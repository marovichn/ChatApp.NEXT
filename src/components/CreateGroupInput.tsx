"use client";

import { FC, useState } from "react";

import SelectFriends from "./SelectFriends";

interface CreateGroupProps {friends:User[], userId:string}

const CreateGroupInput: FC<CreateGroupProps> = ({friends, userId}) => {
  return <div><SelectFriends friends={friends} userId={userId}/></div>;
};

export default CreateGroupInput;
