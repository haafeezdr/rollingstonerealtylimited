"use client";

import 
{
  //  Mail, 
  MessageCircle } from "lucide-react";

interface TeamCardProps {
  name: string;
  role: string;
  image: string;
  // email: string;
  whatsapp: string;
}

export default function TeamCard({
  name,
  role,
  image,
  // email,
  whatsapp,
}: TeamCardProps) {
  return (
    <div className="relative group rounded-2xl overflow-hidden shadow-md">
      
      <img
        src={image}
        className="w-full h-80 object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 md:bg-black/60 bg-gradient-to-t from-black/80 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition flex flex-col items-center justify-end md:justify-center text-white p-4">
        
        <h3 className="text-lg font-semibold">
          {name}
        </h3>

        <p className="text-sm mb-4">
          {role}
        </p>

        <div className="flex gap-4">
          
          {/* <a
            href={`mailto:${email}`}
            className="bg-white text-black p-2 rounded-full"
          >
            <Mail size={18} />
          </a> */}

          <a
            href={`https://wa.me/${whatsapp}`}
            className="bg-green-500 p-2 rounded-full"
          >
            <MessageCircle size={18} />
          </a>

        </div>

      </div>
        <h3 className="hidden md:block text-lg text-center font-semibold">
          {name}
        </h3>

        <p className="hidden md:block text-sm text-center mb-4">
          {role}
        </p>
    </div>
  );
}