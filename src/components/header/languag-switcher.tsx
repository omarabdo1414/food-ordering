"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { Languages } from "@/constants/enums";

import { Globe } from 'lucide-react';

const LanguageSwitcher = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { locale } = useParams();

  const switchLanguage = (newLocale: string) => {
    const path =
      pathname?.replace(`/${locale}`, `/${newLocale}`) ?? `/${newLocale}`;
    router.push(path);
  };

  return (
    <div className="flex">
      {locale === Languages.ARABIC ? (
        <Button
          variant="outline"
          onClick={() => switchLanguage(Languages.ENGLISH)}
          className="mx-3 flex items-center gap-2 hover:bg-gray-100 cursor-pointer"
        >
          <Globe className="mr-2" />
          English
        </Button>
      ) : (
        <Button
          variant="outline"
          onClick={() => switchLanguage(Languages.ARABIC)}
          className="mx-3 flex items-center gap-2 hover:bg-gray-100 cursor-pointer"
        >
          <Globe className="mr-2" />
          العربية
        </Button>
      )}
    </div>
  );
};

export default LanguageSwitcher;