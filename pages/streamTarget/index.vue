<template>
  <div>
    <section class="section is-main-section">
      <stream-tragets ref="s_targets" :url="getBasePath" />
    </section>
  </div>
</template>

<script>
import StreamTragets from '~/components/StreamTargets.vue'

export default {
  name: 'StreamTarget',
  components: { StreamTragets },
  middleware: 'guest',
  meta: { requiresAdmin: true },
  data() {
    return {}
  },
  head() {
    return {
      title: this.$config.appName
    }
  },
  computed: {
    titleStack() {
      return ['Admin', 'Tables']
    },
    getBasePath() {
      return this.reload ? '' : `/StreamTargetLocal`
    }
  },
  mounted() {
    if (this.$refs.s_targets && this.$refs.s_targets.streamTargetDefs) {
      const form = this.$refs.s_targets.streamTargetDefs.form
      form.videoStreamId[
        'field-input'
      ].dataUrl = `/ContentChannelMedia?Filters=mediaType==1,streamType==0,WithIncomingStream`

      form.socialMediaAccountRtmpId[
        'field-input'
      ].dataUrl = `SocialMediaAccountForRtmp`
    }
  }
}
</script>
