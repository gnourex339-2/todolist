import { v4 } from "uuid";



export type Task = {
    id:string;
    content:string;
    createdAt:Date;
    completedAt?:Date;
    status:"to do"|"doing"|"done";
}
export function createTask(    
    content:string,
    status:"to do"|"doing"|"done",
    createdAt:Date,
    completedAt?:Date
   ):Task{
    var t:Task;
    t = {id:v4(),content,createdAt,completedAt,status}
    return t;
}
export type TaskStatus = any