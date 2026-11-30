import React from 'react';
import ForgeReconciler, { useConfig, Stack, Label, Select } from '@forge/react';
import { ContextDecisions, DecisionLog } from './DecisionList';

const App = () => {
  const config = useConfig() as { status?: string; scope?: string } | undefined;
  return config?.scope === 'page' ? <ContextDecisions /> : (
    <Stack space="space.200"><DecisionLog status={config?.status || undefined} /></Stack>
  );
};

/** Classic sidebar config. typings require labelFor; classic macro config ignores it for layout. */
const Config = () => (
  <>
    <Label labelFor="scope">Show</Label>
    <Select
      name="scope"
      options={[
        { label: 'All decisions (log)', value: 'all' },
        { label: 'Decisions linked to this page', value: 'page' },
      ]}
    />
    <Label labelFor="status">Status filter</Label>
    <Select
      name="status"
      options={[
        { label: 'Any status', value: '' },
        { label: 'proposed', value: 'proposed' },
        { label: 'accepted', value: 'accepted' },
        { label: 'superseded', value: 'superseded' },
        { label: 'rejected', value: 'rejected' },
      ]}
    />
  </>
);

ForgeReconciler.render(<React.StrictMode><App /></React.StrictMode>);
ForgeReconciler.addConfig(<Config />);
