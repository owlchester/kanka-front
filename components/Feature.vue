<template>
  <div class="flex flex-col items-center gap-2 md:row-span-3 md:grid md:grid-rows-subgrid md:justify-items-center">
    <i v-bind:class="iconCss()" style="--fa-primary-color: #112B6B; --fa-secondary-color: #4A58FF;" aria-hidden="true"></i>
    <h3 class="text-center">{{title }}</h3>
    <p class="self-start text-center text-pretty text-sm leading-relaxed">{{ lead }}</p>
  </div>
</template>


<script>
export default {
  props: {
    icon: String,
    title: String,
    lead: String,
  },

  methods: {
    iconCss() {
      return this.icon + ' text-5xl mb-2 text-purple';
    }
  }
}
</script>
