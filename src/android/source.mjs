import { transformerSourceLines } from '../lesson/source-lines.mjs';

export const ANDROID_TAG = 'android-17.0.0_r2';
export const ANDROID_COMMIT = '008444ab4b0b846a884dcbe6de97d8d5cd4e7451';

const REPOS = [
  ['frameworks/base/', 'github:aosp-mirror/platform_frameworks_base', ANDROID_COMMIT],
  ['system/core/', 'github:aosp-mirror/platform_system_core', 'f27a8b52f9bf2b6c185c244ea0d7373df6ecfd8a'],
  ['androidx/', 'github:androidx/androidx', '2a557f0e20dbad3033b81022a291279effeead1d'],
  ['frameworks/native/', 'platform/frameworks/native', '593e3052380a5890d9c5fcefcda1e7275f6a2c01'],
  ['art/', 'platform/art', '17abc0efe3aaf5bf18abc9de2c3c9d01f7af84d2'],
  ['bionic/', 'platform/bionic', '1e1721d77f0129d8c097bc7a745c65cece499ae1'],
  ['system/memory/lmkd/', 'platform/system/memory/lmkd', 'd99f40f0d5872c3956dd41c324433eeda96bf08c'],
  ['system/sepolicy/', 'platform/system/sepolicy', '7e7e42e3ff01369c815bc4d4bd9d80e032f92d2b'],
  ['system/security/', 'platform/system/security', '6823d078a9fcd51c373209b48dd45247451a5172'],
  ['hardware/interfaces/', 'platform/hardware/interfaces', 'ad6c3f901a7d9bcd7129c59c6b2bd59348c8e356'],
  ['tools/apksig/', 'platform/tools/apksig', '40ce26b370311ed7aa7718a4545c3664ecde5274'],
  ['kernel/', 'kernel/common', '273c5686044d9b899eecc3ac294fbd88968b830a'],
];

export const androidUrl = (p) => {
  const repo = REPOS.find(([prefix]) => p.startsWith(prefix));
  if (!repo) throw new Error(`${p}: repositório do Android desconhecido`);
  const [prefix, name, commit] = repo, path = p.slice(prefix.length);
  return name.startsWith('github:')
    ? `https://github.com/${name.slice(7)}/blob/${commit}/${path}`
    : `https://android.googlesource.com/${name}/+/${commit}/${path.replace(/#L(\d+)(?:-L\d+)?$/, '#$1')}`;
};

export const transformerAndroidLines = () => transformerSourceLines('android', androidUrl, '');
