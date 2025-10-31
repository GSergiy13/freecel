import {Link} from "@/i18n/routing";
import {useMemo} from "react";
import {useTranslations} from "next-intl";
import Image from "next/image";

interface Crumbs {
  name: string;
  link: string;
}

export const Breadcrumbs = ({ title, category }: {title: string; category: string}) => {
  const t = useTranslations("PostPage")

  const crumbs: Crumbs[] | null = useMemo(() => {
    if (!title) return null;

    const idName = title.split("-").join(" ");

    return [
      {name: "Home", link: "/" },
      {name: `${category}`, link: `/${category.toLowerCase()}` },
      {name: idName, link: "" },
    ]
  }, [category, title])

	return (
    <ul className='flex items-center gap-x-3.5 gap-y-1.5 flex-wrap'>
      {crumbs?.map((crumb, i) => (
        <li
          key={i}
          className="flex items-center gap-3.5"
        >
          <Link
            href={crumb?.link}
            className={`text-sm text-green font-medium ${i === 2 ? "pointer-events-none first-letter:uppercase text-black/30" : ""}`}
          >
            {i === 2 ? crumb?.name : t(crumb?.name)}
          </Link>

          {
            i !== 2 &&
            <Image src="/icons/arrow-right.svg" alt="Right" width={14} height={14} />
          }
        </li>
      ))}
    </ul>
  )
}
