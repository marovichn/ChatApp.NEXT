"use client";

import axios from "axios";
import { ArrowRightFromLine, Trash, UserPlusIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { FC } from "react";

interface GroupActionsProps {
  groupId: string;
  isCreator: boolean;
}

const GroupActions: FC<GroupActionsProps> = ({ groupId, isCreator }) => {
  const router = useRouter();
  async function handleDeleteForEveryone() {
    //set accepted true
    await axios.post("/api/delete-group-for-everyone", { groupId });
    router.push("/dashboard");
  }
  return (
    <div className='flex items-center justify-center p-2 gap-x-3'>
      {isCreator && (
        <div
          onClick={handleDeleteForEveryone}
          className='p-2 bg-red-300/40 hover:bg-red-300/70 rounded-md transition border-[1px] border-red-700'
        >
          <Trash className='text-red-700' />
        </div>
      )}
    </div>
  );
};

export default GroupActions;
