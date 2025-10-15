<template>
  <div v-if="reseted" class="video-player-box">
    <video
      ref="videoPlayer"
      class="video-js vjs-big-play-centered vjs-fill"
    ></video>
  </div>
</template>

<script>
import 'video.js/dist/video-js.css'
import _videojs from 'video.js'
import 'videojs-http-source-selector'
import 'videojs-contrib-quality-levels'
import es from 'video.js/dist/lang/es.json'
const videojs = window.videojs || _videojs

export default {
  name: 'VideoPlayer',
  props: {
    crossOrigin: {
      type: String,
      default: ''
    },
    playsinline: {
      type: Boolean,
      default: false
    },
    customEventName: {
      type: String,
      default: 'statechanged'
    },
    events: {
      type: Array,
      default: () => []
    },
    globalOptions: {
      type: Object,
      default: () => ({
        // document: https://docs.videojs.com/tutorial-options.html#fluid
        autoplay: false,
        controls: true,
        language: 'en',
        languages: {
          es
        },
        inactivityTimeout: 0,
        preload: 'metadata',
        fluid: true,
        html5: {
          vhs: {
            nativeControlsForTouch: true,
            nativeTextTracks: true,
            nativeAudioTracks: true,
            nativeVideoTracks: true,
            hls: {
              handleManifestRedirects: true,
              overrideNative:
                !videojs.browser.IS_ANY_SAFARI && !videojs.browser.IS_IOS,
              useBandwidthFromLocalStorage: true,
              enableLowInitialPlaylist: true,
              limitRenditionByPlayerDimensions: true
            }
          }
        },
        plugins: {
          httpSourceSelector: {
            default: 'auto'
          }
        }
      })
    },
    globalEvents: {
      type: Array,
      default: () => [
        'loadeddata',
        'canplay',
        'canplaythrough',
        'play',
        'pause',
        'waiting',
        'playing',
        'ended',
        'error'
      ]
    },
    trackList: {
      type: Array,
      default: () => []
    },
    media: {
      type: null,
      default: null
    },
    poster: {
      type: String,
      default:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScWUM3gQlrGgrvBpef3ctTt_Zd0gakx4xT_g&usqp=CAU'
    },
    isMuted: {
      type: Boolean,
      default: false
    },
    mimeType: {
      type: [MimeType, String],
      default: null
    },
    height: {
      type: Number,
      default: 200
    },
    // Locale string {en, es ...} for display language on component
    locale: {
      type: String,
      default: 'en'
    },
    preload: {
      type: String,
      default: 'none'
    },
    liveui: {
      type: Boolean,
      default: false
    },
    responsive: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      player: null,
      reseted: true
    }
  },
  computed: {
    playerOptions() {
      return {
        height: this.height,
        muted: this.isMuted,
        language: this.locale,
        autoplay: false,
        poster: this.poster,
        preload: this.preload,
        liveui: this.liveui,
        responsive: this.responsive
      }
    }
  },
  watch: {
    options: {
      deep: true,
      handler(options, oldOptions) {
        this.dispose(() => {
          if (options && options.sources && options.sources.length) {
            this.initialize()
          }
        })
      }
    },
    media(newVal) {
      if (newVal) {
        this.playVideo(newVal, this.mimeType)
      }
    }
  },
  mounted() {
    if (!this.player) {
      this.initialize()
    }
    if (this.media) {
      this.playVideo(this.media, this.mimeType)
    }
  },
  beforeDestroy() {
    if (this.player) {
      this.dispose()
    }
  },
  methods: {
    initialize() {
      const self = this
      const videoObj = this.$refs.videoPlayer
      // videojs options
      const videoOptions = Object.assign(
        {},
        this.globalOptions,
        this.playerOptions
      )
      // ios fullscreen
      if (this.playsinline) {
        videoObj.setAttribute('playsinline', this.playsinline)
        videoObj.setAttribute('webkit-playsinline', this.playsinline)
        videoObj.setAttribute('x5-playsinline', this.playsinline)
        videoObj.setAttribute('x5-video-player-type', 'h5')
        videoObj.setAttribute('x5-video-player-fullscreen', false)
      }
      // cross origin
      if (this.crossOrigin !== '') {
        videoObj.crossOrigin = this.crossOrigin
        videoObj.setAttribute('crossOrigin', this.crossOrigin)
      }
      // avoid error "VIDEOJS: ERROR: Unable to find plugin: __ob__"
      if (videoOptions.plugins) {
        delete videoOptions.plugins.__ob__
      }
      // emit event
      const emitPlayerState = (event, value) => {
        if (event) {
          this.$emit(event, this.player)
        }
        if (value) {
          this.$emit(this.customEventName, { [event]: value })
        }
      }
      // player
      this.player = videojs(videoObj, videoOptions, function () {
        // events
        const DEFAULT_EVENTS = [
          'loadeddata',
          'canplay',
          'canplaythrough',
          'play',
          'pause',
          'waiting',
          'playing',
          'ended',
          'error'
        ]
        const events = DEFAULT_EVENTS.concat(self.events).concat(
          self.globalEvents
        )
        // watch events
        const onEdEvents = {}
        for (let i = 0; i < events.length; i++) {
          if (
            typeof events[i] === 'string' &&
            onEdEvents[events[i]] === undefined
          ) {
            ;((event) => {
              onEdEvents[event] = null
              this.on(event, () => {
                emitPlayerState(event, true)
              })
            })(events[i])
          }
        }
        // player readied
        self.$emit('ready', this)
      })
    },
    dispose(callback) {
      if (this.player && this.player.dispose) {
        if (this.player.techName_ !== 'Flash') {
          this.player.pause && this.player.pause()
        }
        this.player.dispose()
        this.player = null
        this.$nextTick(() => {
          this.reseted = false
          this.$nextTick(() => {
            this.reseted = true
            this.$nextTick(() => {
              callback && callback()
            })
          })
        })
      }
    },
    playVideo(source, type = 'application/x-mpegurl') {
      const video = {
        withCredentials: false,
        type,
        src: source
      }
      // this.player.reset() // in IE11 (mode IE10) direct usage of src() when <src> is already set, generated errors,
      this.player.src(video)
    }
  }
}
</script>

<style></style>
