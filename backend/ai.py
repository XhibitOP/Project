from fastapi import APIRouter, Depends
from database import campaigns_collection
from models import AIRequest, AIResponse
from middleware import verify_token
import openai
import os
import json
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

openai.api_key = os.getenv("OPENAI_API_KEY")


@router.post("/strategy", response_model=AIResponse)
def get_strategy(data: AIRequest, user=Depends(verify_token)):
    query = data.query

    campaigns = list(campaigns_collection.find({}, {"_id": 0}))

    prompt = f"""
You are an expert Ad Campaign AI.

User Query:
{query}

Campaign Data:
{campaigns}

Give:
- ROAS improvement suggestions
- Budget optimization
- Best ad format
- Targeting strategy
"""

    response = openai.ChatCompletion.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}]
    )

    return {
        "response": response.choices[0].message.content
    }

@router.post("/trends")
def get_trends(user=Depends(verify_token)):
    campaigns = list(campaigns_collection.find({}, {"_id": 0}))
    
    prompt = f"""
You are an expert ad intelligence AI for AdPro+, an advertising platform. The user runs native display campaigns for "Steelstofzuiger Pro" (a premium cordless vacuum cleaner) targeting Netherlands, Belgium, and Germany markets.
Current campaigns: {campaigns}
Current date: May 2026.

Generate a market trends analysis report. Return ONLY valid JSON (no markdown, no explanation):

{{
  "headline": "2-sentence punchy AI insight headline about what top advertisers are doing right now",
  "summary": "3-4 sentence detailed analysis of current market conditions, what's working, specific to their category",
  "cards": [
    {{
      "tag": "hot|rising|new",
      "priority": "high|medium",
      "priorityLabel": "emoji + label text",
      "title": "Specific actionable creative upgrade title",
      "desc": "2-3 sentences with specific numbers and tactics relevant to vacuum/home appliance category in NL/BE/DE",
      "stats": [{{"val": "metric", "lbl": "label"}}, {{"val": "metric", "lbl": "label"}}, {{"val": "metric", "lbl": "label"}}],
      "action": "CTA button text ->"
    }}
  ]
}}

Generate exactly 6 cards with very specific, practical advice for their vacuum cleaner ad campaigns in May/June 2026. Make stats realistic and specific.
"""
    try:
        response = openai.ChatCompletion.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}]
        )
        content = response.choices[0].message.content
        clean = content.replace("```json", "").replace("```", "").strip()
        return json.loads(clean)
    except Exception as e:
        return {"error": str(e)}