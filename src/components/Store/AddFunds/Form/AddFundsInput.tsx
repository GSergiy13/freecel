import React from "react";
import Image from "next/image";

interface AddFundsInputProps {
  label: string;
  id: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  imgSrc?: string;
}

export default function AddFundsInput({imgSrc, label, id, placeholder, value, onChange}: AddFundsInputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm text-[#ACACAC] pl-4">{label}</label>

      <div
        className="flex items-center gap-2.5 bg-white/20 border border-white/40 h-[56px] px-[18px] rounded-md
        max-sm:h-[43px]"
      >
        {
          imgSrc &&
            <Image src={imgSrc} alt={label} width={24} height={24}/>
        }

        <input
          type="text"
          onChange={onChange}
          value={value}
          id={id}
          placeholder={placeholder}
          className="bg-transparent border-none font-medium outline-none w-full placeholder:text-[#ACACAC]"
        />
      </div>
    </div>
  )
}