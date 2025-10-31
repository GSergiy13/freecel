// import React, {useState} from "react";
// import AddFundsInput from "@/components/Store/AddFunds/Form/AddFundsInput";
// import Image from "next/image";
//
// type Plan = {
//   id: number;
//   title: string;
//   priceUsd: string;
//   amount: string;
//   currencyCode: string;
//   isActive: boolean;
//   sortOrder: number;
//   createdAt: string;
//   updatedAt: string;
// };
//
// interface AddFundsFormProps {
//   setStatusPay: (string) => void
//   filterRes: null | Plan[]
// }
//
// const buttons: string[] = ["apple-pay-black", "link", "google-pay-black"];
//
// export default function AddFundsForm({setStatusPay, filterRes}: AddFundsFormProps) {
//   const [cardNumber, setCardNumber] = useState<string>("");
//   const [date, setDate] = useState<string>("");
//   const [cvv, setCvv] = useState<string>("");
//
//   const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     const digitsOnly = value.replace(/\D/g, '');
//     const limitedDigits = digitsOnly.slice(0, 16);
//     const formatted = limitedDigits.replace(/(.{4})/g, '$1 ').trim();
//     setCardNumber(formatted);
//   };
//
//   const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const raw = e.target.value;
//     const digits = raw.replace(/\D/g, '').slice(0, 6);
//     let formatted = digits;
//     if (digits.length > 2) {
//       formatted = `${digits.slice(0, 2)} / ${digits.slice(2)}`;
//     }
//
//     setDate(formatted);
//   };
//
//   const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     const formatted = value.replace(/\D/g, '').slice(0, 4);
//     setCvv(formatted);
//   };
//
//   return (
//     <div>
//       <form
//         onClick={(e) => e.preventDefault()}
//         className="flex flex-col gap-6 max-sm:gap-4"
//       >
//         <AddFundsInput
//           label="Номер карты"
//           imgSrc="/store/add-funds/card.svg"
//           id="cardNumber"
//           value={cardNumber}
//           onChange={handleCardNumberChange}
//           placeholder="Введите номер карты"
//         />
//
//         <div className="flex gap-6">
//           <AddFundsInput
//             label="Месяц и Год"
//             id="date"
//             value={date}
//             onChange={handleDateChange}
//             placeholder="MM / YY"
//           />
//
//           <AddFundsInput
//             label="CVC/CVV"
//             id="cvv"
//             value={cvv}
//             onChange={handleCvvChange}
//             placeholder="CVV"
//           />
//         </div>
//
//         <button
//           className='flex items-center justify-center w-full h-[50px] transition
//               duration-300 rounded-md text-sm font-black active:scale-95'
//           style={{
//             background:
//               'radial-gradient(173.4% 211.85% at 89.58% 0%, #3566bf 0%, rgba(53, 102, 191, 0) 100%), ' +
//               'radial-gradient(133.64% 117.73% at -7.92% 50%, #769de3 0%, rgba(118, 157, 227, 0) 100%)',
//             boxShadow: '0 5px 0px 0 #0a2f72'
//           }}
//           onClick={() => setStatusPay("error")}
//         >
//           Оплатить
//         </button>
//       </form>
//
//       <div className="flex items-center justify-between gap-3 pt-6 mt-6 border-t border-white/10 max-sm:pt-4 max-sm:mt-4">
//         {buttons.map((button, index) => (
//           <button
//             key={button}
//             className={`flex items-center justify-center gap-2.5 px-2 h-[50px] w-full rounded-lg transition duration-300
//               active:scale-95 hover:opacity-80
//               ${index === 1 ? "bg-[#00D66F]" : "bg-white"}`}
//             style={index === 1 ? {boxShadow: "0px 4px 0px 0px #1A315B, 0px 10px 20px 0px rgba(54, 102, 191, 0.20)"} : undefined}
//           >
//               <span
//                 className={`text-black font-bold whitespace-nowrap max-sm:hidden ${index === 1 ? "text-base" : "text-lg"}`}>
//                 Pay With
//               </span>
//             <Image
//               src={`/store/add-funds/${button}.svg`} alt={button} width={72} height={24}
//               className={`${index === 1 ? "w-[72x] h-[24px]" : index === 2 ? "w-[61x] h-[23px]" : "w-[59px] h-[27px]"}`}
//             />
//           </button>
//         ))}
//       </div>
//     </div>
//   )
// }