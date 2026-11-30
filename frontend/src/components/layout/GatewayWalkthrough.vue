<template>
  <section id="tools" class="desk-section work-band" aria-labelledby="work-title">
    <header class="chapter-head"><h2 id="work-title">{{ t('home.desk.workTitle') }}</h2><p>{{ t('home.desk.workIntro') }}</p></header>
    <div class="work-layout">
      <div class="task-list" role="group" :aria-label="t('home.desk.navTools')">
        <button v-for="(item, index) in scenarios" :key="item.id" type="button" :aria-pressed="index === selected" aria-controls="work-terminal" @click="selected = index">
          <small>{{ item.label || t('home.desk.native') }}</small><strong>{{ t('home.desk.' + item.id + 'Task') }}</strong><span aria-hidden="true">↗</span>
        </button>
      </div>
      <div id="work-terminal" class="work-terminal">
        <div class="window-bar"><span aria-hidden="true">● ● ●</span><code>{{ scenario.file }}</code><small>{{ t('home.desk.example') }}</small></div>
        <div class="session-text"><p>{{ t('home.desk.' + scenario.id + 'Body') }}</p>
          <code class="shell-command">$ {{ scenario.command }}</code>
          <p class="prompt-line">› {{ t('home.desk.' + scenario.id + 'Prompt') }}</p>
          <pre><code v-for="(line, index) in scenario.lines" :key="line" :class="scenario.colors[index]">{{ line }}{{ '\n' }}</code></pre>
        </div>
        <div class="terminal-outcome"><strong>{{ t('home.desk.result') }}</strong><p>{{ t('home.desk.' + scenario.id + 'Result') }}</p></div>
      </div>
    </div>
  </section>
  <section id="how-it-works" class="desk-section route-chapter" aria-labelledby="route-title">
    <header class="chapter-head"><h2 id="route-title">{{ t('home.desk.routeTitle') }}</h2><p>{{ t('home.desk.routeIntro') }}</p></header>
    <div class="route-path" role="group" :aria-label="t('home.connectionDiagram')">
      <button v-for="(node, i) in nodes" :key="node.id" type="button" :aria-pressed="i === active" aria-controls="route-inspector" @click="active = i">
        <Icon :name="node.icon" size="md" aria-hidden="true"/><strong>{{ t('home.desk.' + node.id) }}</strong>
      </button>
    </div>
    <div id="route-inspector" class="route-inspector">
      <div><code>{{ nodes[active].field }}</code><h3>{{ t('home.desk.' + nodes[active].id) }}</h3><p>{{ t('home.desk.' + nodes[active].id + 'Info') }}</p></div>
      <GatewayMotion :site-name="siteName" :site-logo="siteLogo" :show-caption="false" />
    </div>
  </section>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from '@/components/icons/Icon.vue'
import GatewayMotion from './GatewayMotion.vue'
defineProps<{siteName:string; siteLogo:string}>()
const { t } = useI18n()
const selected = ref(0)
const active = ref(1)
const scenarios = [
  {id:'claude',label:'Claude Code',file:'reports / dates.test.ts',command:'claude',lines:['FAIL  month includes last day','      expected 2 records, received 1','  ↳   src/reports/range.ts:18','      date < endOfMonth'],colors:['warn','','muted','']},
  {id:'codex',label:'Codex',file:'stats / mean.ts',command:'codex',lines:['diff  src/stats/mean.ts','−  if (!values.length) throw Error()','+  if (!values.length) return 0','PASS  mean.test.ts (2 tests)'],colors:['muted','removed','ok','ok']},
  {id:'api',label:'',file:'triage / response.json',command:'POST /v1/responses',lines:['HTTP/1.1 200 OK','{','  "error": "timeout",','  "retryable": true','}'],colors:['ok','','','','']},
]
const scenario = computed(() => scenarios[selected.value])
const nodes = [
  {id:'client',icon:'terminal',field:'POST /v1/messages'},
  {id:'group',icon:'key',field:'x-api-key'},
  {id:'modelNode',icon:'cpu',field:'model'},
  {id:'reply',icon:'checkCircle',field:'200 OK'},
] as const
</script>
