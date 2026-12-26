<script setup lang="ts">
const milestones = [
  { key: 'e1', highlight: true },
  { key: 'e2' },
  { key: 'e4', highlight: true },
  { key: 'e5', highlight: true },
  { key: 'e6' },
  { key: 'e7' },
  { key: 'e8', highlight: true },
  { key: 'e9' },
  { key: 'e10', highlight: true },
  { key: 'e11' },
  { key: 'e13', highlight: true },
  { key: 'e12', future: true },
]
</script>

<template>
  <ol class="mx-auto flex w-full max-w-3xl flex-col text-left">
    <AboutAchievement
      v-for="(milestone, index) in milestones"
      :key="milestone.key"
      :date="$t(`about.history.${milestone.key}.date`)"
      :text="$t(`about.history.${milestone.key}.text`)"
      :highlight="milestone.highlight"
      :future="milestone.future"
      :first="index === 0"
      :last="index === milestones.length - 1"
      :next-is-future="Boolean(milestones[index + 1]?.future)"
    />
  </ol>
</template>
