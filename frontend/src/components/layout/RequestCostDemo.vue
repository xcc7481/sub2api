<template>
  <section id="pricing" class="desk-section cost-chapter" aria-labelledby="cost-title">
    <div class="cost-intro">
      <header class="chapter-head"><h2 id="cost-title">{{ t('home.desk.priceTitle') }}</h2><p>{{ t('home.desk.priceIntro') }}</p></header>
      <div class="actual-rates"><h3>{{ t('home.desk.pricing') }}</h3><slot /></div>
    </div>
    <div class="cost-board">
      <div class="board-head"><strong>{{ t('home.desk.teaching') }}</strong><small>{{ t('home.desk.unit') }}</small></div>
      <fieldset class="desk-picker case-picker">
        <legend>{{ t('home.desk.chooseExample') }}</legend>
        <label v-for="bill in bills" :key="bill.model" :class="{selected: selected === bill.model}">
          <input v-model="selected" type="radio" name="bill-model" :value="bill.model" class="sr-only" />
          {{ bill.model }}
        </label>
      </fieldset>
      <div v-for="row in active.rows" :key="row.id" class="cost-control" :style="{ '--item-color': row.color }">
        <label :for="'qty-'+row.id"><span><i></i>{{ t('home.desk.' + row.id) }}</span><strong>{{ format.format(row.count) }} <small>Tokens</small></strong></label>
        <input :id="'qty-'+row.id" v-model.number="row.count" type="range" min="0" :max="row.max" step="20" :aria-valuetext="format.format(row.count) + ' Tokens'" />
        <small>{{ money(row.rate,2) }} / 1M</small>
      </div>
      <div class="cost-total"><span>{{ t('home.desk.estimate') }}</span><output>{{ money(total) }}</output></div>
      <div class="cost-meter" aria-hidden="true"><i v-for="row in active.rows" :key="row.id" :style="{ flexGrow: total ? subtotal(row) / total : 0, background: row.color }"></i></div>
    </div>
  </section>
  <section id="usage" class="desk-section bill-chapter" aria-labelledby="usage-title">
    <header class="chapter-head"><div class="desk-record-heading"><h2 id="usage-title">{{ t('home.desk.usage') }}</h2><span>{{ t('home.desk.sample') }}</span></div><p>{{ t('home.desk.receiptIntro') }}</p></header>
    <div class="receipt-grid">
      <details v-for="bill in bills" :key="bill.model" class="receipt">
        <summary>
          <strong class="receipt-model">{{ bill.model }}</strong>
          <span class="receipt-task">{{ t('home.desk.' + bill.task) }}</span>
          <span class="receipt-metric"><small>{{ t('home.desk.duration') }}</small>{{ bill.duration }} s</span>
          <span class="receipt-metric"><small>{{ t('home.desk.cost') }}</small><strong>{{ money(billTotal(bill)) }}</strong></span>
          <span class="receipt-toggle">{{ t('home.desk.billDetail') }} <Icon name="chevronDown" size="sm" aria-hidden="true"/></span>
        </summary>
        <div class="bill-lines">
          <p>{{ t('home.desk.' + bill.note) }}</p>
          <table><thead><tr><th>{{ t('home.desk.breakdown') }}</th><th>{{ t('home.desk.count') }}</th><th>{{ t('home.desk.receiptRate') }}</th><th>{{ t('home.desk.subtotal') }}</th></tr></thead>
            <tbody><tr v-for="row in bill.rows" :key="row.id"><th scope="row">{{ t('home.desk.' + row.id) }}</th><td>{{ format.format(row.count) }}</td><td>{{ money(row.rate,2) }}</td><td>{{ money(subtotal(row)) }}</td></tr></tbody>
          </table>
        </div>
      </details>
    </div>
  </section>
</template>
<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from '@/components/icons/Icon.vue'
const { t, locale } = useI18n()
const metrics = [
  { id: 'uncached', max: 10000, color: '#4285d1' },
  { id: 'generated', max: 3000, color: '#cf8546' },
  { id: 'cached', max: 12000, color: '#9981c7' },
] as const

type Quantities = [number, number, number]
function billRows(counts: Quantities, rates: Quantities) {
  return metrics.map((metric, i) => ({ ...metric, count: counts[i], rate: rates[i] }))
}

const bills = reactive([
  { model: 'Claude Sonnet', task: 'claudeTask', note: 'claudeBill', duration: '1.24', rows: billRows([2400, 600, 4000], [2, 8, .2]) },
  { model: 'GPT', task: 'codexTask', note: 'gptBill', duration: '2.68', rows: billRows([640, 1800, 0], [1.5, 6, .15]) },
  { model: 'Gemini Flash', task: 'apiTask', note: 'geminiBill', duration: '0.42', rows: billRows([200, 60, 0], [.5, 2, .1]) },
])
const selected = ref(bills[0].model)
const active = computed(() => bills.find(bill => bill.model === selected.value) ?? bills[0])
const format = computed(() => new Intl.NumberFormat(locale?.value || 'en'))
const subtotal = (row: { count: number; rate: number }) => row.count * row.rate / 1_000_000
const billTotal = (bill: typeof bills[number]) => bill.rows.reduce((sum, row) => sum + subtotal(row), 0)
const total = computed(() => billTotal(active.value))
// All slider steps and teaching rates produce whole millionths of a dollar.
const money = (value:number, digits=6) => '$' + value.toFixed(digits)
</script>
