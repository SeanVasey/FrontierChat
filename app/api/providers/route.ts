import {NextResponse} from 'next/server';
import {modelRegistry} from '@/lib/ai/model-registry';
import {mcpServers, mediaJobs} from '@/lib/mock-data';
export async function GET(){return NextResponse.json({models:modelRegistry,mcpServers,mediaJobs});}
