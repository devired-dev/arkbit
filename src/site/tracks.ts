import { MAGLEV } from '~/v8/maglev/track';
import { TURBOSHAFT } from '~/v8/turboshaft/track';
import { GC } from '~/v8/gc/track';
import { REACT } from '~/react/track';
import { RUST } from '~/rust/track';
import { GHC } from '~/ghc/track';
import { JVM } from '~/jvm/track';
import { ANDROID } from '~/android/track';
import { POSTGRES } from '~/postgres/track';
import { PIX } from '~/pix/track';
import { MONGODB } from '~/mongodb/track';
import { MM } from '~/linux/mm/track';
import { SCHED } from '~/linux/sched/track';

export const TRACKS = [MAGLEV, TURBOSHAFT, GC, REACT, RUST, GHC, JVM, ANDROID, POSTGRES, PIX, MONGODB, SCHED, MM];
