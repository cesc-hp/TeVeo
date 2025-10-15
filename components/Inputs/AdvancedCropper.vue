<template>
  <div class="advanced-cropper">
    <b-loading
      v-model="loading"
      :is-full-page="false"
      :can-cancel="false"
    ></b-loading>

    <cropper
      v-if="!error && image"
      :id="`advanced-cropper-container-${_uid}`"
      :ref="`cropper-${_uid}`"
      class="advanced-cropper-container"
      :stencil-component="stencilComponent"
      :src="image"
      :default-boundaries="boundaries"
      :stencil-props="stencilProps"
      :stencil-size="stencilSize"
      :resize-image="{
        adjustStencil: isResizable
      }"
      :min-height="minHeight"
      :min-width="minWidth"
      :max-height="maxHeight"
      :max-width="maxWidth"
      :image-restriction="imageRestriction"
      @ready="loading = false"
      @error="gotError"
      @change="onChange"
    />
    <div v-if="!error && currentImage" class="results__wrapper">
      <div class="results__coordinates">
        <p class="results__coordinates-title">Result:</p>
        <p class="results__coordinates-value">Width: {{ coordinates.width }}</p>
        <p class="results__coordinates-value">
          Height: {{ coordinates.height }}
        </p>
        <p class="results__coordinates-value">Left: {{ coordinates.left }}</p>
        <p class="results__coordinates-value">Top: {{ coordinates.top }}</p>
      </div>
      <div
        class="results__preview"
        :class="{ preview_circle: stencilComponent === 'circle-stencil' }"
      >
        <img :src="currentImage" alt />
      </div>
    </div>

    <div
      v-if="!error && image"
      class="cropper-actions advanced-accesibility-actions"
    >
      <b-tooltip :label="tr('zoomIn')" type="is-light">
        <b-icon
          icon="magnify-plus-outline"
          type="is-white"
          :size="loadIcon.size"
          @click.native="zoom(2)"
        />
      </b-tooltip>
      <b-tooltip :label="tr('zoomOut')" type="is-light">
        <b-icon
          icon="magnify-minus-outline"
          type="is-white"
          :size="loadIcon.size"
          @click.native="zoom(0.5)"
        />
      </b-tooltip>
      <b-tooltip :label="tr('center')" type="is-light">
        <b-icon
          icon="image-filter-center-focus-weak"
          type="is-white"
          :size="loadIcon.size"
          @click.native="center"
        />
      </b-tooltip>
      <b-tooltip :label="tr('flipH')" type="is-light">
        <b-icon
          icon="flip-horizontal"
          type="is-white"
          :size="loadIcon.size"
          @click.native="flip(true, false)"
        />
      </b-tooltip>
      <b-tooltip :label="tr('flipV')" type="is-light">
        <b-icon
          icon="flip-vertical"
          type="is-white"
          :size="loadIcon.size"
          @click.native="flip(false, true)"
        />
      </b-tooltip>
    </div>
    <div
      v-if="!error && image"
      class="cropper-actions advanced-cropper-actions"
    >
      <b-tooltip :label="tr('load')" type="is-light">
        <b-icon
          :icon="loadIcon.icon"
          :type="loadIcon.type"
          :size="loadIcon.size"
          @click.native="simulateFileInputClick"
        />
      </b-tooltip>
      <b-tooltip :label="tr('deleteButton')" type="is-light">
        <b-icon
          v-if="image"
          icon="trash-can-outline"
          type="is-danger"
          :size="cropIcon.size"
          @click.native="deleteImages"
        />
      </b-tooltip>
      <b-tooltip
        v-if="uploadWithUppy && file"
        :label="tr('upload')"
        type="is-light"
      >
        <b-icon
          :icon="cropIcon.icon"
          :type="cropIcon.type"
          :size="cropIcon.size"
          @click.native="crop"
        />
      </b-tooltip>
    </div>
    <b-upload
      v-if="allowUpload"
      v-show="!image"
      :ref="`fileInput-${_uid}`"
      drag-drop
      :expanded="$attrs.expanded"
      :accept="accept"
      :disabled="$attrs.disabled"
      class="uploader fadeIn animated slow"
      style="width: 100%; heigth: 100%"
      @change.native="previewImage"
    >
      <b-icon
        class="m-6"
        icon="image-search-outline"
        :type="error ? 'is-danger' : 'is-primary'"
        custom-size="mdi-48px"
        style="display: contents"
      />
      {{ $attrs.placeholder }}
    </b-upload>
    <b-icon
      v-else
      v-show="error || loading"
      icon="image-off-outline"
      :type="error ? 'is-danger' : 'is-primary'"
      custom-size="mdi-48px"
      style="text-align: center"
    />
  </div>
</template>

<script>
import { Cropper } from 'vue-advanced-cropper'
import 'vue-advanced-cropper/dist/style.css'
import Vue from 'vue'
import VueI18n from 'vue-i18n'
import Tus from '@uppy/tus'
import messages from '../messages'

Vue.use(VueI18n)

const i18n = new VueI18n({
  locale: 'en',
  fallbackLocale: 'en',
  vueI18nLoader: true,
  messages
})
const Uppy = require('@uppy/core')
// const Tus = require('@uppy/tus')
const Spanish = require('@uppy/locales/lib/es_ES')

export default {
  name: 'AdvancedCropper',
  components: {
    Cropper
  },
  props: {
    value: {
      type: String,
      default: ''
    },
    isResizable: {
      type: Boolean,
      default: false
    },
    allowUpload: {
      type: Boolean,
      default: true
    },
    uploadWithUppy: {
      type: Boolean,
      default: false
    },
    tusEndpoint: {
      type: String,
      default: '/files'
    },
    // MIME Types to upload
    accept: {
      type: String,
      default: 'image/*'
    },
    aspectRatio: {
      type: Number,
      default: 1
    },
    minHeight: {
      type: Number,
      default: undefined
    },
    minWidth: {
      type: Number,
      default: undefined
    },
    maxHeight: {
      type: Number,
      default: undefined
    },
    maxWidth: {
      type: Number,
      default: undefined
    },
    // Width and Height of stencil
    stencilSize: {
      type: Object,
      default: undefined
    },
    // Change mode between rectangle and circle
    stencilComponent: {
      type: String,
      default: 'rectangle-stencil'
    },
    showPreview: {
      type: Boolean,
      default: false
    },
    // Width and Height of boundaries
    boundaries: {
      type: String,
      default: 'fill'
    },
    imageRestriction: {
      type: String,
      default: 'stencil'
    },
    loadIcon: {
      type: Object,
      default: () => {
        return {
          icon: 'folder-open-outline',
          type: 'is-primary',
          size: 'is-default',
          class: ''
        }
      }
    },
    cropIcon: {
      type: Object,
      default: () => {
        return {
          icon: 'upload',
          type: 'is-primary',
          size: 'is-default',
          class: ''
        }
      }
    },
    // Locale string {en, es ...} for display language on component
    locale: {
      type: String,
      default: 'en'
    }
  },
  data() {
    return {
      coordinates: {
        width: 0,
        height: 0,
        left: 0,
        top: 0
      },
      result: {
        coordinates: null,
        image: null
      },
      size: {
        width: null,
        height: null
      },
      image: null,
      currentImage: null,
      file: null,
      error: false,
      loading: true,
      id: null,
      uppy: {}
    }
  },
  computed: {
    stencilProps() {
      return this.isResizable
        ? {
            aspectRatio: this.aspectRatio
          }
        : {
            handlers: {},
            movable: false,
            scalable: false,
            aspectRatio: this.aspectRatio,
            'max-width': this.maxWidth,
            'max-height': this.maxHeight
          }
    }
  },
  watch: {
    value(newVal) {
      this.currentImage = newVal
      this.image = newVal
    },
    image(newVal) {
      // this.$emit('input', newVal)
    },
    currentImage(newVal) {
      this.$emit('input', newVal)
    }
  },
  created() {
    this.currentImage = this.value
    this.image = this.value
    i18n.locale = this.locale
  },
  mounted() {
    const cropper = document.querySelector(
      `#advanced-cropper-container-${this._uid}>.vue-advanced-cropper__boundaries`
    )
    const cropperActions = document.getElementsByClassName(`cropper-actions`)

    if (cropper && cropperActions.length)
      cropperActions.forEach((element) => {
        cropper.appendChild(element)
      })
    if (!this.src) this.loading = false
    else
      setTimeout(() => {
        this.loading = false
      }, 30000)

    // Config Uppy
    if (this.uploadWithUppy) {
      this.uppy = new Uppy({
        autoProceed: true,
        restrictions: {
          allowedFileTypes: [this.accept],
          maxNumberOfFiles: 1
        },
        locale: this.locale === 'es' && Spanish
      })
      this.uppy.use(Tus, {
        endpoint: this.tusEndpoint,
        removeFingerprintOnSuccess: true,
        onAfterResponse: this.parseTUSResponse
      })
      this.uppy.on('file-removed', () => {
        if (
          this.$refs[`fileInput-${this._uid}`] &&
          this.$refs[`fileInput-${this._uid}`].$refs.input
        )
          this.$refs[`fileInput-${this._uid}`].$refs.input.value = null
      })

      this.uppy.on('complete', () => {
        if (
          this.$refs[`fileInput-${this._uid}`] &&
          this.$refs[`fileInput-${this._uid}`].$refs.input
        )
          this.$refs[`fileInput-${this._uid}`].$refs.input.value = null
        this.loading = false
      })
      this.uppy.on('upload-success', (file, response) => {
        // if (file) {
        // const temp = response.uploadURL.split('/') || []
        // const f = {
        //   fileId: temp.slice(-1),
        //   name: file.name,
        //   preview: file.preview,
        //   extension: file.extension,
        //   mimeType: file.type,
        //   uploadURL: response.uploadURL,
        //   size: file.size
        // }
        this.$emit('image-uploaded', file)
        // }
      })
    }
  },
  methods: {
    crop() {
      const { coordinates, canvas } =
        this.$refs[`cropper-${this._uid}`].getResult()
      this.coordinates = coordinates
      // Add files to Uppy if use Uppy
      if (this.uploadWithUppy && this.file) {
        // Cancel all uploads, reset progress and remove all files.
        try {
          this.loading = true
          this.uppy.cancelAll()
          // Update the file content with cropped image
          this.file.data = canvas.toDataURL()
          this.file.fileId = this.uppy.addFile({
            name: this.file.name || '',
            type: this.file.type || 'image/jpeg',
            size: this.file.size,
            data: this.file, // file blob
            preview: this.file.data,
            meta: {
              relativePath: this.file.webkitRelativePath
            },
            isRemote: false,
            source: 'file input'
          })
          this.currentImage = this.file.data
        } catch (error) {
          if (error.isRestriction)
            this.$buefy.toast.open({
              message: error.message,
              type: 'is-warning'
            })
          // eslint-disable-next-line no-console
          else console.error(error)
          this.loading = false
        }
      }
      // Get a cropped image
      else {
        this.currentImage = canvas.toDataURL()
        this.$emit('image-saved', this.currentImage, coordinates)
      }
    },
    gotError() {
      this.loading = false
      this.error = true
      this.image = null
    },
    previewImage(event) {
      const { files } = event.target
      if (files && files.length) {
        // 1. Revoke the object URL, to allow the garbage collector to destroy the uploaded before file
        if (this.image) {
          URL.revokeObjectURL(this.image)
        }
        this.currentImage = ''
        // 2. Create the blob link to the file to optimize performance:
        const blob = URL.createObjectURL(files[0])
        this.file = files[0]
        // Create a new FileReader to read this image binary data
        const reader = new FileReader()
        // Define a callback function to run, when FileReader finishes its job
        reader.onload = (e) => {
          // Note: arrow function used here, so that "this.image" refers to the image of Vue component
          this.image = blob
          this.error = false
        }
        // Start the reader job - read file as a data url (base64 format)
        reader.readAsArrayBuffer(files[0])
      }
    },
    onChange({ coordinates, image, canvas }) {
      this.result = {
        coordinates,
        image
      }
      this.coordinates = coordinates
      // Get a cropped image
      if (canvas && !this.uploadWithUppy) this.currentImage = canvas.toDataURL()
      this.updateSize(coordinates)
      this.$emit('image-saved', this.currentImage, coordinates)
    },
    simulateFileInputClick() {
      if (
        this.$refs[`fileInput-${this._uid}`] &&
        this.$refs[`fileInput-${this._uid}`].$refs.input
      ) {
        // eslint-disable-next-line no-unused-vars
        const innerFInput = this.$refs[`fileInput-${this._uid}`].$refs.input
        innerFInput.click()
      }
    },
    deleteImages() {
      this.image = null
      this.currentImage = null
    },
    tr(key, param = null) {
      return i18n.t(key, param)
    },
    updateSize(coordinates) {
      this.size.width = Math.round(coordinates.width)
      this.size.height = Math.round(coordinates.height)
    },
    zoom(factor) {
      this.$refs[`cropper-${this._uid}`].zoom(factor)
    },
    center() {
      this.$refs[`cropper-${this._uid}`].setCoordinates(
        ({ coordinates, imageSize }) => ({
          left: imageSize.width / 2 - coordinates.width / 2,
          top: imageSize.height / 2 - coordinates.height / 2
        })
      )
    },
    flip(x, y) {
      if (
        this.$refs[`cropper-${this._uid}`].customImageTransforms.rotate %
          180 !==
        0
      ) {
        this.$refs[`cropper-${this._uid}`].flip(!x, !y)
      } else {
        this.$refs[`cropper-${this._uid}`].flip(x, y)
      }
    },
    move(direction) {
      if (direction === 'left') {
        this.$refs[`cropper-${this._uid}`].move(-this.size.width / 4)
      } else if (direction === 'right') {
        this.$refs[`cropper-${this._uid}`].move(this.size.width / 4)
      } else if (direction === 'top') {
        this.$refs[`cropper-${this._uid}`].move(0, -this.size.height / 4)
      } else if (direction === 'bottom') {
        this.$refs[`cropper-${this._uid}`].move(0, this.size.height / 4)
      }
    },
    parseTUSResponse(request, response) {
      if (response) {
        const data = response.getHeader('MediaInfo')
        this.$emit('image-uploaded', data)
      }
      // eslint-disable-next-line no-console
      console.log('TUS Response: ', response)
      // eslint-disable-next-line no-console
      console.log('Uppy Request:', request)
    }
  }
}
</script>
