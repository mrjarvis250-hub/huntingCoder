import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server'; // Added NextRequest

const resend = new Resend('re_VFF2Y5zV_NMyTq9x7xvuBAmQ8N58xpb2o');

export async function POST(request: NextRequest) { // Added type here
    try {
        const { name, email, message } = await request.json();

        const data = await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: 'vanshshukla250@gmail.com',
            subject: `New User visit in your site named : ${name}`,
            html: `
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Message:</strong> ${message}</p>
            `,
        });

        return NextResponse.json({ success: true, data });
    } catch (error: any) { // Added : any to handle the error message squiggle
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}