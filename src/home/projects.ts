import { url } from '~/site/url';

export interface Project { name: string; dir: string; names: string; href?: string }
export const PROJECTS: Project[] = [
  { name: 'linux', dir: 'torvalds/linux', href: url('/linux/'), names: 'handle_mm_fault do_anonymous_page do_wp_page __alloc_pages rmqueue_pcplist __free_one_page kmalloc alloc_from_pcs __slab_free refill_objects kswapd evict_folios do_swap_page out_of_memory copy_process do_exit context_switch pick_eevdf try_to_wake_up can_migrate_task ' },
  { name: 'v8', dir: 'v8/src', href: url('/v8/'), names: 'ParseFunctionLiteral GenerateBytecode VisitSingleBytecode BuildCheckMaps TryMonomorphicCase EvacuateObject CompileLazy ' },
  { name: 'react', dir: 'packages/react-reconciler', href: url('/react/'), names: 'performUnitOfWork beginWork completeWork reconcileChildFibers renderWithHooks dispatchSetState getNextLanes commitRoot flushPassiveEffects ' },
  { name: 'jvm', dir: 'openjdk/src/hotspot', href: url('/jvm/'), names: 'create_vm parse_stream initialize_impl dispatch_next CompiledIC uncommon_trap mem_allocate do_copy_to_survivor_space arm_safepoint lightweight_lock freeze_fast_copy ' },
  { name: 'android', dir: 'frameworks/base', href: url('/android/'), names: 'SecondStageMain forkAndSpecialize binder_transaction startActivityAsUser loopOnce scheduleTraversals syncAndDrawFrame dispatchTouchEvent NterpHotMethod find_and_kill_process acquireWakeLockInternal ' },
  { name: 'postgres', dir: 'src/backend', href: url('/postgres/'), names: 'exec_simple_query heap_update HeapTupleSatisfiesMVCC GetSnapshotData BufferAlloc lazy_scan_heap XLogFlush CreateCheckPoint _bt_search cost_index ExecHashJoin DeadLockCheck ' },
  { name: 'pix', dir: 'bcb/spi', href: url('/pix/'), names: 'pacs.008 pacs.002 pacs.004 EndToEndId AcceptanceDateTime GetEntry CreateClaim PI-Pull-Next RefundFundsRecovery pain.013 CRC16 ' },
  { name: 'mongodb', dir: 'src/mongo', href: url('/mongodb/'), names: 'runCommandInvocation insertDocumentsImpl wt_row_modify wt_txn_visible writeConflictRetry Checkpointer workAllPlans calculateScore optimizePipeline processReplSetRequestVotes runRollback findIntersectingChunk enterCriticalSection ' },
  { name: 'ghc', dir: 'compiler/GHC', href: url('/ghc/'), names: 'tcRnModule solveDict simplExpr dmdAnal tryWW coreToStg cgExpr thunkCode evacuate stmCommitTransaction ' },
  { name: 'go', dir: 'src/runtime', names: 'newproc schedule findRunnable gopark goready mallocgc gcStart stealWork ' },
  { name: 'rust', dir: 'compiler', href: url('/rust/'), names: 'run_compiler advance_token parse_expr fully_expand_fragment lower_to_hir try_mark_green mir_borrowck elaborate_drops collect_items_rec compile_codegen_unit link_binary ' },
  { name: 'kubernetes', dir: 'pkg/kubelet', names: 'syncLoop syncLoopIteration SyncPod HandlePodAdditions HandlePodCleanups scheduleOne ' },
];
