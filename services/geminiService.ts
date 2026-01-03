
import { GoogleGenAI } from "@google/genai";
import { Level } from "../types";

export const getAIHint = async (level: Level, visitedEdges: string[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const prompt = `
    당신은 초등학생을 위한 재미있는 '한줄 그리기' 게임의 도우미입니다.
    레벨 이름: ${level.name}
    노드 정보: ${JSON.stringify(level.nodes)}
    전체 경로: ${JSON.stringify(level.edges.map(e => e.id))}
    이미 지나온 경로: ${JSON.stringify(visitedEdges)}
    
    목표는 모든 선을 한 번씩만 지나서 도형을 완성하는 것입니다.
    초등학생이 이해하기 쉽게 아주 친절하고 재미있는 한국어로 힌트를 주세요. (최대 2문장)
    어떤 숫자의 점으로 가야 할지 혹은 어떤 전략이 필요한지 알려주세요.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "거의 다 왔어요! 선이 홀수 개로 연결된 점부터 시작해보는 건 어떨까요?";
  }
};
