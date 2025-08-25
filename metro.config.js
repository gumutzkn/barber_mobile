const { getDefaultConfig } = require('@expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

// Metro 0.82.0 ve üzeri için güncellenmiş yapılandırma
const config = getDefaultConfig(__dirname, {
  // Serializer ile ilgili özel yapılandırmalar burada tanımlanmalı
});

// Metro'nun serializer yapılandırmasını uyumlu hale getir
if (config.serializer) {
  // isThirdPartyModule özelliğini doğru şekilde ayarla
  delete config.serializer.isThirdPartyModule;
}

module.exports = withNativeWind(config, { input: './app/global.css' });
