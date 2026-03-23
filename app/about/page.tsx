import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { boardMembers } from "@/data/members";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  GraduationCap,
  Handshake,
  Users,
  Quote,
  Building2,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Бидний тухай",
  description:
    "Жугамо нийгэмлэгийн тухай — Монгол дахь Японд сургууль төгсөгчдийн нийгэмлэг",
};

const president = boardMembers.find((m) => m.role === "Ерөнхийлөгч")!;
const boardDirectors = boardMembers.filter(
  (m) =>
    m.role === "Гүйцэтгэх захирал" ||
    m.role === "Удирдах зөвлөлийн гишүүн" ||
    m.role === "Мэдээлэл, харилцааны менежер"
);
const coordinationCouncil = boardMembers.filter((m) =>
  m.role.includes("Зохицуулах")
);
const supervisoryBoard = boardMembers.filter((m) =>
  m.role.includes("Хяналтын")
);

const partners = [
  { name: "JICA Mongolia", nameJp: "JICAモンゴル" },
  { name: "Япон Улсын Элчин Сайдын Яам", nameJp: "在モンゴル日本国大使館" },
  { name: "Mongolia-Japan Center", nameJp: "モンゴル日本センター" },
  { name: "Түншийн холбоо нийгэмлэг", nameJp: "パートナーシップ協会" },
  {
    name: "Хитачи бүсийн үйлдвэрлэлийг дэмжих төв",
    nameJp: "日立地区産業支援センター",
  },
];

function MemberCard({
  member,
}: {
  member: (typeof boardMembers)[0];
}) {
  return (
    <div className="group text-center">
      <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full border-4 border-white shadow-md transition-shadow group-hover:shadow-lg sm:h-32 sm:w-32">
        <ImageWithFallback
          src={member.image}
          alt={member.name}
          fill
          className="object-cover"
          sizes="128px"
          fallbackSrc="https://placehold.co/200x200/1B365D/ffffff?text=JUGAMO"
        />
      </div>
      <h4 className="mt-3 text-sm font-bold text-foreground">{member.name}</h4>
      {member.nameJp && (
        <p className="text-xs text-muted-foreground">{member.nameJp}</p>
      )}
      <p className="mt-1 text-xs font-medium text-primary">{member.role}</p>
      {member.roleJp && (
        <p className="text-[10px] text-muted-foreground">{member.roleJp}</p>
      )}
      <p className="mx-auto mt-2 max-w-[200px] text-xs leading-relaxed text-muted-foreground">
        {member.bio}
      </p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Бидний тухай" />

        {/* What is JUGAMO */}
        <section className="mx-auto mb-20 max-w-4xl">
          <div className="rounded-2xl bg-secondary p-8 text-white sm:p-12">
            <div className="flex items-start gap-4">
              <GraduationCap className="mt-1 h-8 w-8 shrink-0 text-accent" />
              <div>
                <h2 className="text-xl font-bold sm:text-2xl">
                  ЖУГАМО гэж?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                  ЖУГАМО (JUGAMO) нь Монгол дахь Японд сургууль төгсөгчдийн
                  нийгэмлэг юм. 2015 онд байгуулагдсан бөгөөд Японд суралцаж
                  төгссөн Монгол иргэдийн хоорондын харилцаа холбоог бэхжүүлж,
                  мэдлэг туршлагаа хуваалцах, Монгол-Японы найрамдал, хамтын
                  ажиллагааг хөгжүүлэхэд хувь нэмрээ оруулж байна.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-lg bg-white/10 p-4">
                    <Users className="mb-2 h-5 w-5 text-accent" />
                    <p className="text-sm font-semibold">Гишүүдийн холбоо</p>
                    <p className="mt-1 text-xs text-white/60">
                      Харилцаа холбоог бэхжүүлэх
                    </p>
                  </div>
                  <div className="rounded-lg bg-white/10 p-4">
                    <GraduationCap className="mb-2 h-5 w-5 text-accent" />
                    <p className="text-sm font-semibold">Мэдлэг туршлага</p>
                    <p className="mt-1 text-xs text-white/60">
                      Туршлагаа хуваалцах
                    </p>
                  </div>
                  <div className="rounded-lg bg-white/10 p-4">
                    <Handshake className="mb-2 h-5 w-5 text-accent" />
                    <p className="text-sm font-semibold">Найрамдал</p>
                    <p className="mt-1 text-xs text-white/60">
                      Монгол-Японы хамтын ажиллагаа
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* President's greeting */}
        <section className="mx-auto mb-20 max-w-3xl">
          <SectionHeading title="Ерөнхийлөгчийн мэндчилгээ" />
          <div className="rounded-2xl border border-border bg-white p-8 sm:p-10">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-primary/20 sm:h-28 sm:w-28">
                <ImageWithFallback
                  src={president.image}
                  alt={president.name}
                  fill
                  className="object-cover"
                  sizes="112px"
                  fallbackSrc="https://placehold.co/200x200/1B365D/ffffff?text=JUGAMO"
                />
              </div>
              <div>
                <Quote className="mb-3 h-6 w-6 text-primary/30" />
                <p className="text-sm leading-relaxed text-foreground/80 sm:text-base">
                  Эрхэм гишүүд болон хамтран ажиллагсдаа! Жугамо нийгэмлэг нь
                  Японд суралцаж төгссөн бид бүхний хамтын гэр юм. Бид нэг
                  нэгнээ дэмжиж, хамтдаа Монгол-Японы найрамдлыг хөгжүүлэхэд
                  хувь нэмрээ оруулсаар байх болно. Та бүхнийг нийгэмлэгийн үйл
                  ажиллагаанд идэвхтэй оролцохыг урьж байна.
                </p>
                <div className="mt-4">
                  <p className="text-sm font-bold text-foreground">
                    {president.name}
                  </p>
                  <p className="text-xs text-primary">{president.role}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Board of Directors */}
        <section className="mb-16">
          <SectionHeading
            title="Удирдах зөвлөл"
            subtitle="理事会"
          />
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-4">
            <MemberCard member={president} />
            {boardDirectors.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </section>

        {/* Coordination Council */}
        <section className="mb-16">
          <SectionHeading
            title="Зохицуулах зөвлөл"
            subtitle="調整委員会"
          />
          <div className="flex justify-center gap-8">
            {coordinationCouncil.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </section>

        {/* Supervisory Board */}
        <section className="mb-16">
          <SectionHeading
            title="Хяналтын зөвлөл"
            subtitle="監査委員会"
          />
          <div className="flex justify-center gap-8">
            {supervisoryBoard.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </section>

        {/* Partner Organizations */}
        <section>
          <SectionHeading
            title="Хамтрагч байгууллагууд"
            subtitle="パートナー組織"
          />
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-xl border border-border bg-white p-4 transition-shadow hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {partner.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {partner.nameJp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
