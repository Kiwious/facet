import { GetPublisherByIdQuery } from "@/graphql/generated";
import Image from "next/image";
import Link from "next/link";
import ProfilePosts from "./profile-posts";
import { CheckCircle2, ChevronRight, EllipsisVertical } from "lucide-react";

interface Props {
  profile: GetPublisherByIdQuery["getPublisherById"];
}

export default function Profile({ profile }: Props) {
  return (
    <div>
      <div className="relative -ml-4">
        <div className="h-48 w-full rounded-2xl bg-black">
          {profile.bannerUrl && (
            <Image
              alt="Banner"
              src={profile.bannerUrl}
              width={1200}
              height={208}
              unoptimized
              className="size-full rounded-2xl object-cover"
            />
          )}
        </div>
        <div className="flex mt-4">
          {profile.imageUrl ? (
            <div className="absolute bottom-0 left-0 rounded-t-4xl bg-[#19191B] p-3">
              <Image
                alt="Logo"
                src={profile.imageUrl}
                width={76}
                height={76}
                unoptimized
                className="rounded-[20px]"
              />
            </div>
          ) : (
            <div className="size-[100px] rounded-2xl bg-black"></div>
          )}
        </div>
      </div>
      <div className=" mt-4 flex justify-between items-center">
        <div className="min-w-0">
          <Link
            target="_blank"
            rel="noopener noreferrer"
            href={profile.link}
            className="font-semibold text-xl flex items-center"
          >
            {profile.name}
            <CheckCircle2 className="size-4 ml-2" />
          </Link>
          <div className="text-muted">333 Tsd. Abonnenten</div>
          <div className="max-w-[90%] flex hover:text-muted-foreground cursor-pointer">
            <p className="truncate">
              ntv ist ein deutscher Nachrichtensender mit Sitz in Köln. Er
              berichtet rund um die Uhr über Politik, Wirtschaft, Börse, Sport
              und Wetter, im Fernsehen, online und per App.
            </p>
            <ChevronRight />
          </div>
        </div>
        <div className="bg-white py-4 px-6 rounded-lg text-black font-semibold mr-4">
          Folgen
        </div>
        <EllipsisVertical />
      </div>
      <div className="sm:max-w-[75%] flex flex-col space-y-8 mt-12">
        <ProfilePosts profile={profile} />
      </div>
    </div>
  );
}
