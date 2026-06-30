import {NextResponse} from 'next/server';
export async function POST(){return NextResponse.json({status:'queued',message:'FFmpeg render orchestration placeholder. Run server-side only; never in browser.',renderJobId:'render_mock_1'});}
