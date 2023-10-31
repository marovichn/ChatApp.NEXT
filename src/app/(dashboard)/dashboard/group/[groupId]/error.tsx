"use client";

import { XCircle } from "lucide-react";
import { FC } from "react";

interface errorProps {}

const error: FC<errorProps> = ({}) => {
  return (
    <div className="w-full h-full flex flex-col gap-y-5 items-center justify-center pb-20">
      <XCircle className="text-red-500" size={100}/>
      Group deleted by creator or group does not exist.
      Try reloading.
    </div>
  );
};

export default error;
