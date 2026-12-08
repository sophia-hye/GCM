import Image from "next/image";
import { existsSync } from "fs";
import { join } from "path";
import { Container } from "@/components/ui";

const BANNER_PATH = "/img/gcm-consulting.webp";

/**
 * Consulting 페이지 상단 배너.
 * public/img/gcm-consulting.webp 파일이 존재할 때만 렌더링한다.
 * (파일이 없으면 아무것도 표시하지 않아 깨진 이미지가 노출되지 않음)
 */
export function ConsultingBanner() {
  const exists = existsSync(join(process.cwd(), "public", "img", "gcm-consulting.webp"));
  if (!exists) return null;

  return (
    <section className="pt-8 sm:pt-12">
      <Container>
        <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5">
          <Image
            src={BANNER_PATH}
            alt="미국 대학 테니스 단식 결승을 마치고 관중석에서 나와 함께 환호하는 같은 팀 선수들"
            width={1536}
            height={1032}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="h-auto w-full"
          />
        </div>
      </Container>
    </section>
  );
}
