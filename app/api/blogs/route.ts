import { promises as fs } from 'fs';
import { NextResponse } from 'next/server';
import path from 'path';

export async function GET(){
    try {
        const data = await fs.readdir('blogData',"utf-8")
        let myfile;
        let allblogs = [];
        for (let index = 0; index < data.length; index++) {
            const element = data[index];
            const filePath = path.join(process.cwd(), 'blogData/' + element);
            const myfile = await fs.readFile(filePath, 'utf-8')
            allblogs.push(JSON.parse(myfile))
            
        }
        return NextResponse.json(allblogs)
    } catch (error) {
        console.error('some error occured',error)
        return NextResponse.json({error:'Internal sever error'})
    }
}