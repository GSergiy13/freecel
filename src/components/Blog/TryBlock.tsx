import Image from "next/image";
import {Link} from "@/i18n/routing";
import {useTranslations} from "next-intl";

export default function TryBlock() {
  const t = useTranslations("")
  
  return (
    <div className="sticky top-[calc(50%-250px)]">
      <div
        className="flex flex-col gap-5 max-w-[314px]
        max-lg:max-w-full max-lg:grid max-lg:grid-cols-2 max-lg:items-center
        max-sm:grid-cols-1 max-sm:max-w-[314px] max-sm:mx-auto"
      >
        <div className="relative w-full h-[200px] rounded-[10px] overflow-hidden max-lg:h-[221px] max-sm:h-[200px]">
          <Image src="/blog/try.webp" alt="Try chess" fill className="object-cover !border-none !m-0 rounded-[10px]"/>
        </div>

        <div className="flex flex-col gap-5">
          <Link
            href="/"
            className="btn !h-[56px]"
          >
            <span className="font-semibold text-lg text-white">{t("Try for free")}</span>
          </Link>
  
          <div className="flex flex-col gap-2.5">
            <Image
              src="/icons/stars.svg" alt="Try chess" width={128} height={24} className="w-[128px] h-6 !border-none !m-0 !mx-auto"
            />
  
            <div className="flex items-center gap-2.5 justify-center">
              <div className="w-4 h-4">
                <Image src="/icons/google.svg" alt="Google" width={16} height={16} className="!m-0 !border-none"/>
              </div>
  
              <p className="text-black/40 !m-0 !p-0">
                {t.rich('with 3k', {
                  span: (chunks) => <span className="text-black/100">{chunks}</span>
                })}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}