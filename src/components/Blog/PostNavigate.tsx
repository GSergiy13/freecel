import {BlogPost} from "@/components/Blog/types";
import Image from "next/image";
import {Link} from "@/i18n/routing";
import {useTranslations} from "next-intl";

interface PostNavigateProps {
	posts: BlogPost[]
	category: string
	slug: string | undefined
}

export default function PostNavigate({posts, category, slug}: PostNavigateProps) {
	const slugs = posts?.map((post: BlogPost) => post.slug.toString());
	const t = useTranslations("PostPage")
	
	const currentIndex = slugs.findIndex(
		(s) => s.trim().toLowerCase() === (slug || "").trim().toLowerCase()
	);
	
	const safeIndex = currentIndex === -1 ? 0 : currentIndex;
	
	const prevSlug: string = slugs[(safeIndex - 1 + slugs.length) % slugs.length];
	const nextSlug: string = slugs[(safeIndex + 1) % slugs.length];
	
	return(
		<div className="max-w-[1276px] px-4 w-full mx-auto">
			<div className="flex justify-between w-full pt-[30px] border-t border-white/5">
				<Link
					href={`/${category.toLowerCase()}/${prevSlug}`}
					className="flex items-center gap-2.5 text-green"
				>
					<Image src="/icons/arrow-left.svg" alt="Left" width={14} height={14} />
					<span>{t("Previous page")}</span>
				</Link>
				<Link
					href={`/${category.toLowerCase()}/${nextSlug}`}
					className="flex items-center gap-2.5 text-green"
				>
					<span>{t("Next page")}</span>
					<Image src="/icons/arrow-right.svg" alt="Right" width={14} height={14} />
				</Link>
			</div>
		</div>
	)
}