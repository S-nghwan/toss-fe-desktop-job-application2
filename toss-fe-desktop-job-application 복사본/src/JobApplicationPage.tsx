import { margin, Stack } from '@toss/emotion-utils';
import { FormSections } from 'applyjob/formsections';
import { Preview } from 'applyjob/preview';
import { Header, PageLayout } from 'lib/page';
import { toast } from 'lib/toast';
import { ui } from 'lib/ui';

import { useState, useEffect } from 'react'
import { Form } from "./types/form";
import axios from "axios";

// 직무 경험 Obejct
type Experience = {
  title: string;
  period: string;
};


export function JobApplicationPage() {
  return (
    <>
      <Page />
      <toast.Placeholder />
    </>
  );
}

function Page() {
  const [form, setForm] = useState<Form>({
    jobCatalogId: "",
    shortIntroduction: "",
    relatedExperiences: [{ title: "", period: "" }], // 시작 1개 (원하면 []로)
  });

  // Preview 전용 (200ms 지연)
  const [previewForm, setPreviewForm] = useState<Form>(form);
  useEffect(() => {
    const timer = setTimeout(() => {
      setPreviewForm(form);
    }, 200);

    return () => clearTimeout(timer);
  }, [form]);

  const [selectedSectionIndex, setSectionIndex] = useState<number>(0); // 현재 Secttions 편집중 index
  const [selectedIndex, setSelectedIndex] = useState<number>(0);       // 현재 편집중 index


  // 자식이 id/value 주면 부모가 반영
  const handleFieldChange = (id: string, value: string) => {
    setForm((prev) => ({ ...prev, [id]: value }));
    console.log('User insert Form!!! ', form)
  };

  
  // ✅ experiences 리스트 업데이트 (row 하나 교체)
  const handleExperienceChange = (index: number, next: Experience) => {
    setForm((prev) => {
      const list = [...prev.relatedExperiences];
      list[index] = next;
      return { ...prev, relatedExperiences: list };
    });
  };

  // 섹션 클릭한 Index 셋팅
  const selectSections = (index: number) => {
    setSectionIndex(index);
  };
  // 직무 경험 클릭한 Index 셋팅
  const selectExperience = (index: number) => {
    setSelectedIndex(index);
  };

  /** Experience 추가/삭제 */
  const addExperience = () => {
    // 3개이상 추가 작성 불가(버튼노출안함, 스크립트 방어코드 추가)
    if (form.relatedExperiences.length >2) return

    setForm((prev) => ({
      ...prev,
      relatedExperiences: [...prev.relatedExperiences, { title: "", period: "" }],
    }));

    // 추가 후 마지막 직무 경험 index 셋팅
    setSelectedIndex(form.relatedExperiences.length);
  };

  const removeExperience = (index: number) => {
    if (form.relatedExperiences.length == 1) return
    setForm((prev) => ({
      ...prev,
      relatedExperiences: prev.relatedExperiences.filter((_, i) => i !== index),
    }));
  };

  const validation = (form: Form) => {
    let errorMsg: string = '';

    // 지원포지션 필수
    if (!form.jobCatalogId) {
      errorMsg = "지원하는 포지션을 선택해주세요.";
      toast.error(errorMsg);
      return false
    }

    // 자기소개: 300자 이내
    if (form.shortIntroduction.length > 300) {
      errorMsg = "자기소개는 300자 이내로 작성해주세요.";
      toast.error(errorMsg);
      return false
    } else {
      // 자기소개
      if (!form.shortIntroduction.trim()) {
        errorMsg = "자기소개를 입력해주세요.";
        toast.error(errorMsg);
        return false
      }
    }

    // relatedExperiences: 최소 1개(요건에 따라)
    if (!form.relatedExperiences || form.relatedExperiences.length === 0) {
      errorMsg = "직무 관련 경험을 1개 이상 추가해주세요.";
      toast.error(errorMsg);
      return false
    } else {
      // 각 경험 항목 검사
      
      form.relatedExperiences.map((exp) => {
        const itemErr: Partial<Record<"title" | "period", string>> = {};

        if (!exp.title.trim()) errorMsg = "제목을 입력해주세요.";
        if (!exp.period.trim()) errorMsg = "기간을 입력해주세요.";
        
        return itemErr;
      });
      if (errorMsg != '') {
        toast.error('직무 경험을 입력해주세요.');
        return false
      }
    }
    if (errorMsg == '') {
      return true
    } else {
      toast.error(errorMsg);
      return false
    }
  }

  /** 지원서 제출 */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validation(form)) {
      fetchApply()
    }
  };

  const [loading, setLoading] = useState(false);
  const fetchApply = async () => {
  if (loading) return;

  setLoading(true);

  try {
    await axios.post("/api/jobs/apply", form, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    toast.success("지원 완료되었습니다.");
  } catch (err) {
    toast.error("제출 중 오류가 발생했습니다.");
  } finally {
    setLoading(false);
  }
};

  return (
    <PageLayout
      header={
        <Header
          title={<h2>신규 지원하기</h2>}
          right={
            <Stack.Horizontal gutter={20} css={margin.left(16)}>
              <ui.Button variant="primary" onClick={handleSubmit}>제출하기</ui.Button>
            </Stack.Horizontal>
          }
        />
      }
      body={<Preview 
              form={previewForm}
              onSelectSection={selectSections}
              onSelectExperience={selectExperience}
              onAddExperience={addExperience}
              onRemoveExperience={removeExperience}/>}
      aside={<FormSections 
              form={form}
              selectedSectionIndex={selectedSectionIndex}
              selectedIndex={selectedIndex}
              onExperiencesChange={handleExperienceChange}
              onFieldChange={handleFieldChange} />}
    />
  );
}
