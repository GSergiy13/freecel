'use client'

import {useParams} from 'next/navigation'

import { BlogPost } from '@/components/Blog/types'
import {Breadcrumbs} from "@/components/Blog/Breadcrumbs";
import TryBlock from "@/components/Blog/TryBlock";
import Image from "next/image";
import {useTableOfContents} from "@/hooks/useTableOfContents";
import {useTranslations} from "next-intl";
import PostNavigate from "@/components/Blog/PostNavigate";
import NoIndex from "@/components/Blog/NoIndex";

interface PostProps {
	post: BlogPost
	posts: BlogPost[]
	category: string
}

export default function Post({ post, posts, category }: PostProps) {
	
	const { locale, id } = useParams()
	const t = useTranslations("")

	const isAr: string = locale === 'ar' ? 'rtl' : '';
	const slug: string | undefined = Array.isArray(id) ? id[0] : id
	
	const { cleanHtml } = useTableOfContents(post?.content || '');
	
	if (!post) {
		return <NoIndex />
	}

	return (
		<section>
			<div className={`pt-5 pb-16 flex flex-col gap-16 max-sm:gap-10`}>
				{post?.content ? (
					<article
						className={`max-w-[1276px] px-4 w-full mx-auto grid grid-cols-[1fr_314px] gap-10 max-lg:grid-cols-1 max-lg:gap-0 ${isAr}`}
					>
						<div>
							<Breadcrumbs title={post.title} category={category} />
							
							<div className="strapi-post pt-5">
								<h1 className='text-4xl uppercase text-dark-blue font-[1000]'>{post?.title}</h1>
								
								<div className='relative mb-6 w-full py-[29.99%] overflow-hidden rounded-[24px] border-4 border-white mt-5'>
									<Image
										src={post?.image?.url ? `${process.env.NEXT_PUBLIC_IMG_BASE}${post?.image.url}` : "/blog/no-image.webp"}
										fill
										alt={post?.image?.alternativeText ? post?.image?.alternativeText : post?.title}
										className='absolute w-full h-full object-cover object-left !border-none !m-0'
									/>
								</div>
								
								<div className="hidden max-lg:block mb-5 max-sm:hidden">
									<TryBlock/>
								</div>
								
								{post.introduction && (
									<div
										className='mb-2'
										dangerouslySetInnerHTML={{__html: post.introduction}}
									/>
								)}
								
								<div dangerouslySetInnerHTML={{__html: cleanHtml}}/>
							</div>
						</div>
						
						<div className="max-lg:hidden max-sm:block max-sm:mt-10">
							<TryBlock />
						</div>
					</article>
				) : (
					<h2 className='py-5 text-center font-medium text-xl text-black/60'>
						{t('No posts available')}
					</h2>
				)}
				
				{post?.content && <PostNavigate posts={posts} category={category} slug={slug} />}
			</div>
		</section>
	)
}
