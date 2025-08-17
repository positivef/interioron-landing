export async function addUserToNotion(formData: {
  name: string;
  email: string;
  timing: string;
  budget: string;
  family: string;
  priority: string;
  experience: string;
}) {
  const notionApiKey = process.env.NOTION_API_KEY;
  const databaseId = process.env.NOTION_DATABASE_ID;

  // 환경변수 디버깅 (개발 환경에서만)
  if (process.env.NODE_ENV === 'development') {
    console.log('Environment variables check:');
    console.log('NOTION_API_KEY exists:', !!notionApiKey);
    console.log('NOTION_DATABASE_ID exists:', !!databaseId);
    console.log('NOTION_API_KEY length:', notionApiKey?.length || 0);
    console.log('NOTION_DATABASE_ID length:', databaseId?.length || 0);
  }

  if (!notionApiKey || !databaseId) {
    throw new Error('Notion API Key or Database ID is missing');
  }

  // 노션 데이터베이스 속성에 맞게 데이터 변환
  const properties: any = {
    이름: {
      title: [
        {
          text: {
            content: formData.name
          }
        }
      ]
    },
    이메일: {
      email: formData.email
    }
  };

  // 추가 속성들이 노션에 있다면 추가
  if (formData.timing) {
    properties['희망 시공 시기'] = {
      select: {
        name: formData.timing === 'thisMonth' ? '이번 달' : 
              formData.timing === '1-3months' ? '1~3개월 내' : '미정'
      }
    };
  }

  if (formData.budget) {
    properties['예산'] = {
      select: {
        name: formData.budget === 'under1000' ? '1,000만 미만' :
              formData.budget === '1000-2000' ? '1,000~2,000만' : '2,000만 이상'
      }
    };
  }

  if (formData.family) {
    properties['우리집 가족 구성'] = {
      select: {
        name: formData.family === 'single' ? '1인가구' :
              formData.family === 'couple' ? '부부' : '자녀 동반'
      }
    };
  }

  if (formData.priority) {
    properties['가장 중요하게 생각하는 항목'] = {
      select: {
        name: formData.priority === 'style' ? '스타일' :
              formData.priority === 'insulation' ? '단열' :
              formData.priority === 'storage' ? '수납' : '예산'
      }
    };
  }

  if (formData.experience) {
    properties['인테리어 경력 여부'] = {
      select: {
        name: formData.experience === 'first' ? '처음이에요' : '예전에 해봤어요'
      }
    };
  }

  const res = await fetch('https://api.notion.com/v1/pages', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${notionApiKey}`,
      'Content-Type': 'application/json',
      'Notion-Version': '2022-06-28'
    },
    body: JSON.stringify({
      parent: { database_id: databaseId },
      properties: properties
    })
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`Notion API error: ${error}`);
  }

  return await res.json();
} 