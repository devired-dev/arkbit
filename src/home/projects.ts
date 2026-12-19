import { url } from '~/site/url';

export interface Project { name: string; dir: string; names: string; href?: string }
export const PROJECTS: Project[] = [
  { name: 'linux', dir: 'kernel/sched', names: 'start_kernel schedule context_switch copy_process do_sys_openat2 handle_mm_fault wake_up_process ' },
  { name: 'v8', dir: 'v8/src', href: url('/v8/'), names: 'ParseFunctionLiteral GenerateBytecode VisitSingleBytecode BuildCheckMaps TryMonomorphicCase EvacuateObject CompileLazy ' },
  { name: 'react', dir: 'packages/react-reconciler', href: url('/react/'), names: 'performUnitOfWork beginWork completeWork reconcileChildFibers renderWithHooks dispatchSetState getNextLanes commitRoot flushPassiveEffects ' },
  { name: 'go', dir: 'src/runtime', names: 'newproc schedule findRunnable gopark goready mallocgc gcStart stealWork ' },
  { name: 'rust', dir: 'compiler', names: 'rustc_borrowck rustc_middle rustc_mir_build rustc_hir_typeck rustc_codegen_llvm ' },
  { name: 'kubernetes', dir: 'pkg/kubelet', names: 'syncLoop syncLoopIteration SyncPod HandlePodAdditions HandlePodCleanups scheduleOne ' },
];
