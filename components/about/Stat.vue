<template>

  <div class="rounded bg-purple flex flex-col gap-3 text-white py-14">
    <span class="text-3xl md:text-4xl font-bold">{{ amount }}</span>
    <span>{{ text }}</span>
  </div>
</template>


<script>
export default {
  props: {
    amount: String,
    text: String,
  },
}
</script>
