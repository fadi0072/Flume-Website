"use client";

import { InputFieldProps } from "@/utils/interfaces/contact";
import { useField } from "formik";

export default function InputField({
  label,
  as = "input",
  rows,
  ...props
}: InputFieldProps) {
  const [field, meta] = useField(props.name);

  return (
    <div>
      <label className="block mb-3 text-white text-[18px] font-[800]">
        {label}
      </label>
      {as === "textarea" ? (
        <textarea
          {...field}
          {...props}
          rows={rows}
          className="w-full bg-[#0B0E13] border border-[#1E2634] rounded-md px-4 py-3 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-sky-500 resize-none"
        />
      ) : (
        <input
          {...field}
          {...props}
          className="w-full bg-[#0B0E13] border border-[#1E2634] rounded-md px-4 py-3 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-sky-500"
        />
      )}
      {meta.touched && meta.error ? (
        <p className="text-red-500 text-sm mt-1">{meta.error}</p>
      ) : null}
    </div>
  );
}
