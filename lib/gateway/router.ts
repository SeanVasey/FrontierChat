import {adapterForModel, UnifiedChatRequest} from './adapters';
export function routeChatRequest(input:UnifiedChatRequest){const adapter=adapterForModel(input.modelId);return {adapterShape:adapter.shape,providerRequest:adapter.buildRequest(input),privacyWarning:input.modelId.includes('local')?undefined:'This request may leave local infrastructure unless Privacy Cut is enabled.'};}
export function estimateCost(inputTokens:number,outputTokens:number,inputCost:number,outputCost:number){return (inputTokens/1_000_000)*inputCost+(outputTokens/1_000_000)*outputCost;}
