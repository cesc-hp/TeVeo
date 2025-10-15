<script>
export default {
  fetch({ redirect, $config }) {
    redirect(301, $config.appHomeUrl)
  }
}
</script>
