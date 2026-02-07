import { css } from '@emotion/react';
import { ui } from 'lib/ui';
import { useEffect, useState } from 'react';
import axios from "axios";

type Position = {
  id: number;
  name: string
};

type Props = {
  selected: Position|null;
  onSelect: (value: string) => void;
};

export function JobCatalog({ selected, onSelect }: Props) {
  
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get<{ positions: Position[] }>(
        "/api/job-catalogs" // ⭐ 상대경로 (localhost 자동)
      );

      setPositions(res.data.positions);
    } catch (e) {
      setError("채용 목록을 불러오지 못했습니다 😢");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div 
      aria-label="job catalog list"
      css={css`
        max-height: 300px;
        overflow-y: auto;
      `}
    >

      {positions.map((job) => (

        <ui.TextButton
          key={job.id}
          onClick={() => {console.log('카테고리 클릭이벤트', job); onSelect(job.name);}}
          aria-pressed={true}
          css={css`
          width: 100%;
          text-align: left;
          padding-left: 14px;
          font-size: 0.9rem;
          color: var(--blue500);
        `}>
          {job.name}
        </ui.TextButton>


      ))}
    </div>
  );
}
