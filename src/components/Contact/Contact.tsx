"use client"

import Input from "@/ui/Input";
import {useState} from "react";
import {toast} from "react-toastify";
import {useTranslations} from "next-intl";
import {useParams} from "next/navigation";

export default function Contact() {
	const [name, setName] = useState<string>("");
	const [email, setEmail] = useState<string>("");
	const [message, setMessage] = useState<string>("");
	
	const [loading, setLoading] = useState<boolean>(false)
	
	const {locale} = useParams();
	const t = useTranslations("Contact");
	const isAr: string = locale === "ar" ? "rtl" : ""
	
	const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		
		if (!email || !email.includes("@")) {

			toast.info("Заповніть поле корректно");
			return;
		}
		
		setLoading(true)
		
		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, name, message }),
			});
			
			if (!response.ok) {
				console.error("Failed to send email");
				toast.error("A sending error occurred.");
				return;
			}
			
			setEmail("");
			toast("Message sent!");
		} catch (error) {
			console.error(error);
			toast.error("A sending error occurred.");
		} finally {
			setLoading(false);
		}
	}
	
  return (
	  <section className={isAr}>
		  <div className="container">
			  <div className="max-w-[400px] mx-auto pt-[108px] pb-20 flex flex-col gap-5 max-sm:py-10">
				  <h1 className='text-[38px] text-center text-dark-blue uppercase font-[1000] max-sm:text-2xl'>{t("Contact US")}</h1>
				  
				  <form
					  className="flex flex-col gap-5"
					  onSubmit={(e) => e.preventDefault()}
				  >
					  <Input
						  value={name}
						  id={"name"}
						  placeholder={t("Enter your full name")}
						  label={t("Name")}
						  type={""}
						  setValue={setName}
					  />
					  
					  <Input
						  value={email}
						  id={"Email"}
						  placeholder={"email@example.com"}
						  label={t("Email")}
						  type={""}
						  setValue={setEmail}
					  />
					  
					  <div
						  className="relative"
					  >
						  <label
							  htmlFor={"message"}
							  className='cursor-pointer inline-block text-sm pb-2 px-[18px] text-[#acacac]'
						  >
							  {t("Message")}
						  </label>
						  
						  <textarea
							  value={message}
							  onChange={e => setMessage(e.target.value)}
							  id={"message"}
							  className="border-none outline-none font-medium min-h-[160px] w-full rounded-[20px] text-[#232323]
                    placeholder:text-[#ACACAC] p-[18px] bg-white backdrop-blur-[2px] resize-none"
						  />
					  </div>
					  
					  <button
						  className="mt-1 btn !h-[51px]"
						  type={"submit"}
						  onClick={handleClick}
					  >
						  <span>{loading ? `${t("Sending")}` : `${t("Send Message")}`}</span>
					  </button>
				  </form>
			  </div>
		  </div>
	  </section>
  )
}