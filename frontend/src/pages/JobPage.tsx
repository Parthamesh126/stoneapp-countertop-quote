import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { getJob, updateJob } from '../api';
import { CountertopConfigurator } from '../features/countertop/CountertopConfigurator';
import type { CountertopConfig } from '../features/countertop/pricing';

function readSavedConfig(value: string | null): CountertopConfig | undefined {
  if (!value) return undefined;
  try { return JSON.parse(value) as CountertopConfig; }
  catch { return undefined; }
}

export function JobPage() {
  const id = Number(useParams().id);
  const queryClient = useQueryClient();
  const { data: job, error } = useQuery({ queryKey: ['jobs', id], queryFn: () => getJob(id) });
  const saveDesign = useMutation({
    mutationFn: (config: CountertopConfig) => {
      if (!job) throw new Error('Job is not loaded yet.');
      return updateJob({ ...job, material: config.material, countertopConfigJson: JSON.stringify(config) });
    },
    onSuccess: (savedJob) => {
      queryClient.setQueryData(['jobs', id], savedJob);
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
    },
  });

  if (error) return <p className="errors">{error.message}</p>;
  if (!job) return <p>Loading…</p>;

  return (
    <>
      <div className="job-heading"><div><Link to="/" className="back-link">← All jobs</Link><h1>{job.customerName}</h1><p className="muted">Countertop quote workspace · {job.material}</p></div><span className="job-status">Draft estimate</span></div>
      {saveDesign.error && <p className="errors">{saveDesign.error.message}</p>}
      <CountertopConfigurator initialMaterial={job.material} initialConfig={readSavedConfig(job.countertopConfigJson)} onSave={(config) => saveDesign.mutateAsync(config).then(() => undefined)} />
    </>
  );
}
