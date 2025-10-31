import {useTranslations} from "next-intl";

export default function Block7() {
	const t = useTranslations("Block7")
	
	return (
    <section className="overflow-hidden">
	    <div className="container">
		    <div className="py-[60px] max-sm:py-10 grid grid-cols-2 gap-4 max-sm:grid-cols-1">
			    <h2>
				    {t("Dive Into the World")}
			    </h2>
			    <p className="text-black/80">
				    {t("Dive into the classic")}
			    </p>
		    </div>
	    </div>
    </section>
	)
}