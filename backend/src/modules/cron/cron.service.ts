import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import Parser from 'rss-parser';
import { RSS_FEEDS } from '../../shared/constants/rss.constants.js';
import { PrismaService } from '../../core/prisma/prisma.service.js';

type FeedItem = {
  mediaContent?: { $?: { url?: string } };
  'content:encoded'?: string;
};

const parser = new Parser<object, FeedItem>({
  customFields: { item: [['media:content', 'mediaContent']] },
});

// Feeds put the image in an enclosure, in <media:content> or only in the HTML
export function getImageUrl(item: Parser.Item & FeedItem) {
  const html = `${item['content:encoded'] ?? ''}${item.content ?? ''}`;
  return (
    item.enclosure?.url ??
    item.mediaContent?.$?.url ??
    html.match(/<img[^>]+src="([^"]+)"/)?.[1]
  );
}

@Injectable()
export class CronService {
  private readonly logger = new Logger(CronService.name);

  constructor(private readonly prismaService: PrismaService) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async postRssFeed() {
    const results = await Promise.allSettled(
      Object.values(RSS_FEEDS).map(async ({ url, image, banner }) => ({
        feed: await this.getRssFeed(url),
        image,
        banner: banner ?? null,
      })),
    );

    for (const result of results) {
      if (result.status === 'rejected') {
        this.logger.warn(`Skipping RSS feed: ${String(result.reason)}`);
        continue;
      }
      const { feed, image, banner } = result.value;
      const link = feed.link ?? '';
      const name = feed.title ?? 'Unknown';

      let publisher = await this.prismaService.orm.public.Publisher.where({
        link,
      }).first();

      if (!publisher) {
        publisher = await this.prismaService.orm.public.Publisher.create({
          name,
          link,
          imageUrl: image,
          bannerUrl: banner,
        });
      } else if (
        publisher.imageUrl !== image ||
        publisher.bannerUrl !== banner
      ) {
        await this.prismaService.orm.public.Publisher.where({
          id: publisher.id,
        }).update({ imageUrl: image, bannerUrl: banner });
      }

      for (const item of feed.items) {
        const guid = item.guid ?? item.link;
        if (!guid || !item.title) {
          continue;
        }

        const post = await this.prismaService.orm.public.Post.where({
          guid,
        }).first();
        if (post) {
          continue;
        }

        await this.prismaService.orm.public.Post.create({
          guid,
          title: item.title,
          content: item.contentSnippet ?? '',
          publisherId: publisher.id,
          createdAt: item.isoDate ? new Date(item.isoDate) : undefined,
          imageUrl: getImageUrl(item),
        });
      }
    }
  }

  private async getRssFeed(url: string) {
    try {
      return await parser.parseURL(url);
    } catch (error) {
      throw new Error(`${url}: ${String(error)}`, { cause: error });
    }
  }
}
