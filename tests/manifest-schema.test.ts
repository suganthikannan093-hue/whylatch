import { readFileSync } from 'fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { createDecisionService } from '../src/domain/decisions';
import { MemoryRepo } from '../src/storage/memoryRepo';

// Forge custom entities reject (422) any attribute not declared in manifest.yml.
const manifest = parse(readFileSync(new URL('../manifest.yml', import.meta.url), 'utf8'));
const attrs = (name: string) =>
  Object.keys(manifest.app.storage.entities.find((e: any) => e.name === name).attributes);

describe('manifest entity schema', () => {
  it('declares every attribute a stored Decision can have', async () => {
    const svc = createDecisionService({ repo: new MemoryRepo() } as any);
    const d: any = await svc.create({
      title: 'Use Kafka for order events',
      rationale: 'Need replay and high throughput; RabbitMQ lacks log retention',
      options: ['Kafka', 'RabbitMQ', 'SQS'],
      status: 'accepted',
      links: [{ type: 'jira-issue', id: 'ACME-1' }],
    });
    const declared = new Set(attrs('decision'));
    for (const k of [...Object.keys(d), 'supersedes', 'supersededBy']) expect(declared, k).toContain(k);
  });
  it('declares link row attributes', () => {
    expect(attrs('decisionlink').sort()).toEqual(['decisionId', 'target']);
  });
});

describe('rovo:mcp and app.rovo metadata', () => {
  it('exposes the existing actions as MCP tools', () => {
    const mcp = manifest.modules['rovo:mcp'];
    expect(mcp).toHaveLength(1);
    expect(mcp[0].key).toBe('decisiontrail-mcp');
    expect(mcp[0].name).toBe('WhyLatch');
    expect(mcp[0].name.length).toBeLessThanOrEqual(30);
    const actionKeys = new Set(manifest.modules.action.map((a: { key: string }) => a.key));
    expect(mcp[0].tools).toEqual(['extract-decisions', 'save-decision', 'find-decisions', 'explain-why']);
    for (const tool of mcp[0].tools) expect(actionKeys.has(tool)).toBe(true);
  });

  it('declares app.rovo metadata within Atlassian limits', () => {
    const rovo = manifest.app.rovo;
    expect(rovo.tag).toBe('whylatch');
    expect(rovo.tag.length).toBeLessThanOrEqual(8);
    expect(rovo.description.length).toBeGreaterThan(0);
    expect(rovo.description.length).toBeLessThanOrEqual(100);
    expect(Array.isArray(rovo.keywords)).toBe(true);
    expect(rovo.keywords.join('').length).toBeLessThanOrEqual(50);
  });
});

describe('Confluence Decision log macro config', () => {
  it('uses classic sidebar config, not a custom config resource', () => {
    const macros = manifest.modules.macro;
    expect(macros).toHaveLength(1);
    expect(macros[0].key).toBe('decisiontrail-decision-log');
    expect(macros[0].render).toBe('native');
    expect(macros[0].resource).toBe('decision-log');
    // Custom config.resource + ForgeReconciler.addConfig() is invalid and
    // surfaces in Confluence as "Error loading the extension!".
    expect(macros[0].config).toEqual({ openOnInsert: true });
    const resourceKeys = (manifest.resources as { key: string }[]).map((r) => r.key);
    expect(resourceKeys).toContain('decision-log');
    expect(resourceKeys).not.toContain('decision-log-config');
  });
});
