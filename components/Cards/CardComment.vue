<template>
  <article class="media card-titled-picture-recent mb-2">
    <figure class="media-left mr-2">
      <p class="image is-64x64">
        <b-image
          class="media-left mr-1"
          src="https://t3.ftcdn.net/jpg/04/52/14/26/360_F_452142615_r4jiqYsnEJoRQpl3VIJoRyi7DzUqX0dw.jpg"
          alt="A random image"
          ratio="4by4"
          placeholder=".png"
          :rounded="true"
        ></b-image>
      </p>
    </figure>
    <div class="media-content">
      <div class="content">
        <p class="mb-0" style="text-overflow: overflow-ellipsis">
          <strong> {{ item.userId }} </strong>
        </p>
        <p class="overflow-ellipsis-3">
          {{ item.comment }}
        </p>
      </div>
    </div>
  </article>
</template>

<script>
export default {
  name: 'CardComment',
  props: {
    item: {
      type: Object,
      // eslint-disable-next-line vue/require-valid-default-prop
      default: null
    }
  },
  data() {
    return {}
  },
  methods: {}
}
</script>
