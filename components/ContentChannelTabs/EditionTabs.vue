<template>
  <b-tabs
    v-if="editionMode"
    position="is-centered"
    class="block section-tabs border-botton-less"
    :size="isMobileOrTablet ? '' : 'is-large'"
  >
    <b-tab-item :label="$t('mediasLabel')">
      <div class="column is-12 p-0">
        <section
          v-show="!currentMedias || !currentMedias.length"
          class="column is-12 p-3"
        >
          <b-tabs
            :size="!isMobileOrTablet ? 'is-medium' : 'is-small'"
            class="
              block
              section-tabs
              border-botton-less border-botton-vertical-less
            "
            :vertical="isMobileOrTablet ? false : true"
            :position="!isMobileOrTablet ? '' : 'is-centered'"
            animation="slide-next"
          >
            <b-tab-item
              :label="$tc('video', 2) + ` ${totalVideos}`"
              icon="video"
            >
              <c-channel-media-tab
                :title-label="$tc('video', 2)"
                :icon-header="'video'"
                :myfilters="'mediaType==1,streamType==1'"
                :edition-mode="loggedIn"
                :content-channel-id="contentChannel.id || ''"
                @associate="associateMedia"
                @share="shareMedia"
                @items-available="(n) => (totalVideos = (n && `(${n})`) || '')"
              />
            </b-tab-item>
            <b-tab-item
              :label="$tc('audio', 2) + ` ${totalAudios}`"
              icon="volume-high"
            >
              <c-channel-media-tab
                :title-label="$tc('audio', 2)"
                :icon-header="'volume-high'"
                :myfilters="'mediaType==0,streamType==1'"
                :edition-mode="loggedIn"
                :content-channel-id="contentChannel.id || ''"
                @associate="associateMedia"
                @share="shareMedia"
                @items-available="(n) => (totalAudios = (n && `(${n})`) || '')"
              />
            </b-tab-item>
            <!-- <b-tab-item
              :label="$tc('imageLabel', 2) + ` ${totalImg}`"
              icon="image"
            >
              <c-channel-media-tab
                :title-label="$tc('imageLabel', 2)"
                :icon-header="'image'"
                :myfilters="'mediaType==2,streamType==1'"
                :edition-mode="loggedIn"
                :content-channel-id="contentChannel.id || ''"
                @associate="associateMedia"
                @share="shareMedia"
                @items-available="(n) => (totalImg = (n && `(${n})`) || '')"
              />
            </b-tab-item> -->
            <b-tab-item
              :label="$tc('videoStreamLabel', 2) + ` ${totalVideoStream}`"
              icon="video-box"
            >
              <c-channel-media-tab
                :title-label="$tc('videoStreamLabel', 2)"
                :icon-header="'video-box'"
                :myfilters="'mediaType==1,streamType==0'"
                :edition-mode="loggedIn"
                :content-channel-id="contentChannel.id || ''"
                @associate="associateMedia"
                @share="shareMedia"
                @items-available="
                  (n) => (totalVideoStream = (n && `(${n})`) || '')
                "
              />
            </b-tab-item>
            <b-tab-item
              :label="$tc('audioStreamLabel', 2) + ` ${totalAudioStream}`"
              icon="music-box-outline"
            >
              <c-channel-media-tab
                :title-label="$tc('audioStreamLabel', 2)"
                :icon-header="'music-box-outline'"
                :myfilters="'mediaType==0,streamType==0'"
                :edition-mode="loggedIn"
                :content-channel-id="contentChannel.id || ''"
                @associate="associateMedia"
                @share="shareMedia"
                @items-available="
                  (n) => (totalAudioStream = (n && `(${n})`) || '')
                "
              />
            </b-tab-item>
          </b-tabs>
        </section>
      </div>
    </b-tab-item>
    <b-tab-item :label="$tc('publication', 2)">
      <publications-tab
        :edition-mode="loggedIn"
        :content-channel-id="contentChannel.id || ''"
      />
    </b-tab-item>
    <b-tab-item :label="$tc('category', 2)">
      <categories-tab
        :is-loading="false"
        :edition-mode="loggedIn"
        :content-channel-id="contentChannel.id || ''"
      />
    </b-tab-item>
    <b-tab-item :label="$tc('member', 2)">
      <members-tab
        :is-loading="false"
        :edition-mode="loggedIn"
        :content-channel-id="contentChannel.id || ''"
      />
    </b-tab-item>
    <b-tab-item :label="$tc('rtmpAccount', 2)">
      <div class="columns is-flex is-multiline m-3">
        <SocialMediaRTMPAccounts
          class="ml-3 is-fullwidth"
          :content-channel-id="contentChannel.id || ''"
          :reload="reloadRTMPAccounts"
        />
      </div>
    </b-tab-item>
    <b-tab-item :label="$tc('streamTargetLabel', 2)">
      <div class="columns is-flex is-multiline m-3">
        <stream-targets
          class="ml-3 is-fullwidth"
          :content-channel-id="contentChannel.id || ''"
          :reload="reloadStreamTargets"
        />
      </div>
    </b-tab-item>
  </b-tabs>
</template>

<script>
import {
  DynamicForm,
  EmailComponent,
  CheckboxPicker
} from 'premium-tesh-ui-lib'
import CategoriesTab from '~/components/ContentChannelTabs/CategoriesTab.vue'
import MembersTab from '~/components/ContentChannelTabs/MembersTab.vue'
import PublicationsTab from '~/components/ContentChannelTabs/PublicationsTab.vue'
import CChannelMediaTab from '~/components/ContentChannelTabs/CChannelMediaTab.vue'
import SocialMediaRTMPAccounts from '~/components/SocialMediaRTMPAccounts.vue'
import StreamTargets from '~/components/StreamTargets.vue'
import DynamicField from '~/components/Inputs/DynamicField.vue'
// import MediasTab from '~/components/ContentChannelTabs/MediasTab.vue'
import TabsComponent from '~/components/TabsComponent.vue'
import utilitiesMixin from '~/mixins/utilitiesMixin'

export default {
  name: 'EditionTabs',
  components: {
    // CardTitledPicture,
    // MediaVisualizer,
    CategoriesTab,
    MembersTab,
    PublicationsTab,
    SocialMediaRTMPAccounts,
    StreamTargets,
    // MediasTab,
    CChannelMediaTab
  },
  mixins: [utilitiesMixin],
  middleware: 'guest',
  props: {
    contentChannel: {
      type: Object,
      required: true
    },
    editionMode: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      itemView: false,
      isLoading: false,
      saveChanges: false,
      reloadCategory: false,
      reloadRTMPAccounts: false,
      reloadStreamTargets: false,
      rtmpAccounts: [],
      addChannelMembersForm: {
        members: {
          type: DynamicField,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: '',
            parameters: [
              {
                member: {
                  type: EmailComponent,
                  default: '',
                  'field-wrapper': { class: 'is-12' },
                  'field-input': {
                    label: this.$tc('member'),
                    placeholder: this.$t('placeholder', {
                      key: this.$tc('member').toLowerCase()
                    })
                  }
                }
              }
            ]
          },
          save(newVal) {
            const v = {}
            for (const index in newVal) {
              v[index] = {}
              Object.keys(newVal[index]).forEach((field) => {
                if (field !== 'duplicated') {
                  v[index][field] = newVal[index][field].save
                    ? newVal[index][field].save(newVal[index][field].value)
                    : newVal[index][field].value
                }
              })
            }

            return JSON.stringify(v)
          },
          render: (v) => {
            if (v) {
              try {
                const json = JSON.parse(v)
                return json
              } catch (error) {
                return null
              }
            }
          },
          value: null
        },
        permissions: {
          type: CheckboxPicker,
          default: [
            'allowAdmin',
            'allowMedias',
            'allowMembers',
            'allowCategories'
          ],
          'field-wrapper': {
            class: 'is-12 group-is-block'
          },
          'field-input': {
            label: this.$tc('permission', 2),
            horizontal: false,
            options: {
              allowAdmin: this.$t('allowAdmin', {
                key: this.$t('configuration')
              }),
              allowMedias: this.$t('allowAdmin', { key: 'Multimedia' }),
              allowMembers: this.$t('allowAdmin', {
                key: this.$tc('member', 2)
              }),
              allowCategories: this.$t('allowAdmin', {
                key: this.$tc('category', 2)
              })
            }
          },
          save: (v) => {
            // eslint-disable-next-line no-console
            console.log(v)
          }
        }
      },
      totalVideos: '',
      totalAudios: '',
      totalImg: '',
      totalVideoStream: '',
      totalAudioStream: ''
    }
  },
  computed: {
    baseUrl() {
      return '/ContentChannel'
    },
    currentMedias() {
      return []
    },
    currentMembers() {
      return []
    }
  },
  methods: {
    goToPublication(id) {
      this.$router.push('/publication/' + id)
    },
    addMembers() {
      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.addChannelMembersForm,
          cardTitle: this.$tc('member', 2),
          cardSubtitle: this.$t('add', { element: null }),
          preventSubmit: true,
          isInModal: true,
          cardWidth: 700,
          locale: this.$i18n.locale
        },
        events: {
          onSubmit: (values) => {
            this.saveChanges = true
          }
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    changeMemberPerms(item, index) {
      this.loadFormData(this.addChannelMembersForm, item)
      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.addChannelMembersForm,
          cardTitle: this.$tc('member', 2),
          cardSubtitle: this.$t('edit', { element: this.$tc('permission', 2) }),
          preventSubmit: true,
          isInModal: true,
          cardWidth: 700,
          locale: this.$i18n.locale
        },
        events: {
          onSubmit: (values) => {
            this.saveChanges = true
          },
          'form-close': () => {}
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    deleteMember(item, index) {
      this.$refs.cdialog.confirm({
        message: this.$t('confirmMssg'),
        cancelText: this.$t('cancelButton'),
        confirmText: this.$t('deleteButton'),
        onCancel: () => {},
        onConfirm: () => {}
      })
    },
    addOrEditMedias(item = null) {},
    deleteMedia(item, index) {
      this.$refs.cdialog.confirm({
        message: this.$t('confirmMssg'),
        cancelText: this.$t('cancelButton'),
        confirmText: this.$t('deleteButton'),
        onCancel: () => {},
        onConfirm: () => {}
      })
    },
    associateMedia(media) {
      const tabs = [
        {
          id: 0,
          label: this.$tc('publication', 2)
        }
      ]
      if (media && media.mediaType === 1 && media.streamType === 0)
        tabs.push({
          id: 1,
          label: this.$tc('transmission', 2)
        })

      this.$buefy.modal.open({
        parent: this,
        component: TabsComponent,
        props: {
          cardTitle: this.$t('associationLabel'),
          preventSubmit: true,
          isInModal: true,
          cardWidth: 700,
          action: 'association',
          contentChannelId: this.contentChannel.id,
          media,
          tabs
        },
        events: {
          'form-saved': () => {
            this.$emit('close')
          }
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    shareMedia(media) {
      this.$buefy.modal.open({
        parent: this,
        component: TabsComponent,
        props: {
          cardTitle: this.$t('share'),
          preventSubmit: false,
          isInModal: true,
          cardWidth: 800,
          action: 'share',
          contentChannelId: this.contentChannel.id,
          tabs: [
            {
              id: 0,
              label: this.$tc('contentChannelLabel', 2)
            },
            {
              id: 1,
              label: this.$t('users')
            }
          ]
        },
        events: {
          'share-cChannel': (channelList) => {
            const channelsId = channelList.map(function (channel) {
              return channel.id
            })
            this.$axios
              .post('ContentChannelMedia/ContentChannelsToMedia', {
                contentChannelId: channelsId,
                mediaEntityId: media.mediaId
              })
              .then((response) => {
                this.$buefy.toast.open({
                  message: this.$t('shareSuccess'),
                  type: 'is-success'
                })
              })
              .catch((error) => {
                this.$buefy.toast.open({
                  message: `Error: ${error.message}`,
                  type: 'is-danger'
                })
              })
          },
          'form-saved': () => {
            console.log('recibe')
          }
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    }
  }
}
</script>

<style></style>
<i18n>
{
  "en": {
    "rankingLabel": "Ranking",
    "socialMediaNameLabel": "Name",
    "destinationAppLabel": "Destination Application",
    "hostLabel": "Host",
    "portLabel": "Port",
    "destinationStreamLabel": "Destination Stream",
    "placeholderSelect": "Select a {key}...",
    "useSSLLabel": "SSL",
    "propertiesLabel": "Properties",
    "rankingLabel": "Ranking",
    "sourceLabel": "Source",
    "enabledLabel": "Enabled"
  },
  "es": {
    "rankingLabel": "Ranking",
    "ownerIdLabel": "Propietario",
    "socialMediaNameLabel": "Nombre",
    "destinationAppLabel": "Aplicación de Destino",
    "hostLabel": "Host",
    "portLabel": "Puerto",
    "destinationStreamLabel": "Nombre del Destino del Flujo",
    "placeholderSelect": "Seleccione una {key}...",
    "useSSLLabel": "SSL",
    "propertiesLabel": "Propiedades",
    "rankingLabel": "Ranking",
    "sourceLabel": "Fuente",
    "enabledLabel": "Activo"
  }
}
</i18n>
