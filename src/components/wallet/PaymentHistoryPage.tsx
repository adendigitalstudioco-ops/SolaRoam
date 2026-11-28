import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type TouchEvent as ReactTouchEvent,
  type UIEvent as ReactUIEvent,
} from 'react'
import { Loader2 } from 'lucide-react'
import Icon from '../Icon'
import Portal from '../Portal'
import PaymentRow from './PaymentRow'
import TransactionDetailSheet from './TransactionDetailSheet'
import type { FiatCurrency } from '../../config/rates'
import { useAppStore } from '../../store/useAppStore'
import { normalizeTr } from '../../utils/text'
import {
  asFiatCurrency,
  dateInputValue,
  endOfDay,
  findCashbackForPayment,
  groupTransactionsByDate,
  matchesPaymentFilter,
  startOfDay,
  transactionSearchText,
  TRANSACTION_FILTERS,
  type PaymentFilter,
} from '../../utils/payments'

type PaymentHistoryPageProps = {
  open: boolean
  onClose: () => void
  initialTransactionId?: string | null
}

const PAGE_SIZE = 12

function shortDate(value: string): string {
  if (!value) return ''
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
  }).format(new Date(`${value}T12:00:00`))
}

function dateRangeLabel(dateFrom: string, dateTo: string): string {
  if (!dateFrom && !dateTo) return 'Date range'
  const start = dateFrom ? shortDate(dateFrom) : 'Start'
  const end = dateTo ? shortDate(dateTo) : 'Today'
  return `${start} – ${end}`
}

export default function PaymentHistoryPage({
  open,
  onClose,
  initialTransactionId = null,
}: PaymentHistoryPageProps) {
  const transactions = useAppStore((state) => state.transactions)
  const currency = useAppStore((state) => state.currency)
  const fiatCurrency: FiatCurrency = asFiatCurrency(currency)

  const [filter, setFilter] = useState<PaymentFilter>('all')
  const [query, setQuery] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [datePickerOpen, setDatePickerOpen] = useState(false)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [refreshing, setRefreshing] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [pullDistance, setPullDistance] = useState(0)

  const scrollRef = useRef<HTMLDivElement | null>(null)
  const touchStartY = useRef<number | null>(null)
  const refreshTimer = useRef<number | null>(null)
  const loadTimer = useRef<number | null>(null)
  const loadingRef = useRef(false)

  useEffect(() => {
    if (!open) return
    setFilter('all')
    setQuery('')
    setDateFrom('')
    setDateTo('')
    setDatePickerOpen(false)
    setVisibleCount(PAGE_SIZE)
    setRefreshing(false)
    setLoadingMore(false)
    setPullDistance(0)
    setSelectedId(initialTransactionId ?? null)
  }, [open, initialTransactionId])

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
    setLoadingMore(false)
  }, [filter, query, dateFrom, dateTo])

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (selectedId) {
          setSelectedId(null)
          return
        }
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose, selectedId])

  useEffect(() => {
    return () => {
      if (refreshTimer.current) window.clearTimeout(refreshTimer.current)
      if (loadTimer.current) window.clearTimeout(loadTimer.current)
    }
  }, [])

  const filtered = useMemo(() => {
    const needle = normalizeTr(query.trim())
    return transactions
      .filter((transaction) => {
        if (!matchesPaymentFilter(transaction, filter)) return false
        if (needle && !transactionSearchText(transaction).includes(needle)) return false
        const time = new Date(transaction.createdAt).getTime()
        if (dateFrom && time < startOfDay(new Date(`${dateFrom}T00:00:00`)).getTime()) {
          return false
        }
        if (dateTo && time > endOfDay(new Date(`${dateTo}T00:00:00`)).getTime()) {
          return false
        }
        return true
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
  }, [transactions, filter, query, dateFrom, dateTo])

  const visible = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount],
  )
  const groups = useMemo(() => groupTransactionsByDate(visible), [visible])
  const hasMore = visibleCount < filtered.length
  const hasFilters = filter !== 'all' || query.trim() !== '' || dateFrom !== '' || dateTo !== ''
  const selected = selectedId
    ? transactions.find((transaction) => transaction.id === selectedId)
    : undefined
  const selectedCashback = selected
    ? findCashbackForPayment(transactions, selected)
    : undefined

  const loadMore = () => {
    if (!hasMore || loadingRef.current || refreshing) return
    loadingRef.current = true
    setLoadingMore(true)
    loadTimer.current = window.setTimeout(() => {
      setVisibleCount((count) => Math.min(count + PAGE_SIZE, filtered.length))
      setLoadingMore(false)
      loadingRef.current = false
    }, 650)
  }

  const handleScroll = (event: ReactUIEvent<HTMLDivElement>) => {
    const element = event.currentTarget
    const distanceToBottom =
      element.scrollHeight - element.scrollTop - element.clientHeight
    if (distanceToBottom < 180) loadMore()
  }

  const refresh = () => {
    if (refreshing) return
    setRefreshing(true)
    setPullDistance(0)
    refreshTimer.current = window.setTimeout(() => {
      setRefreshing(false)
      setVisibleCount(PAGE_SIZE)
    }, 900)
  }

  const handleTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (scrollRef.current && scrollRef.current.scrollTop <= 0) {
      touchStartY.current = event.touches[0]?.clientY ?? null
    }
  }

  const handleTouchMove = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (touchStartY.current === null || refreshing) return
    const y = event.touches[0]?.clientY ?? touchStartY.current
    const delta = y - touchStartY.current
    if (delta > 0 && scrollRef.current && scrollRef.current.scrollTop <= 0) {
      setPullDistance(Math.min(76, delta * 0.55))
    }
  }

  const handleTouchEnd = () => {
    if (pullDistance > 48) {
      refresh()
    } else {
      setPullDistance(0)
    }
    touchStartY.current = null
  }

  const clearFilters = () => {
    setFilter('all')
    setQuery('')
    setDateFrom('')
    setDateTo('')
    setDatePickerOpen(false)
  }

  if (!open) return null

  return (
    <Portal>
      <div
        className="payment-history-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Transaction history"
      >
        <div className="payment-history-shell">
          <header className="payment-history-header">
            <button
              type="button"
              onClick={onClose}
              aria-label="Back"
              className="payment-history-back app-press"
            >
              <Icon name="chevron-left" size={20} strokeWidth={2.2} />
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-600">
                Wallet
              </p>
              <h1 className="mt-0.5 text-[22px] font-bold tracking-tight text-slate-800">
                Payment History
              </h1>
            </div>
            <span className="payment-history-count">{filtered.length} transactions</span>
          </header>

          <div className="payment-history-top">
            <div className="payment-history-search">
              <Icon name="search" size={17} className="shrink-0 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search transactions"
                aria-label="Search transactions"
                className="min-w-0 flex-1 bg-transparent text-[14px] font-medium text-slate-700 outline-none placeholder:text-slate-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-slate-400"
                >
                  <Icon name="x" size={13} />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setDatePickerOpen((value) => !value)}
              aria-expanded={datePickerOpen}
              aria-label={`Date range: ${dateRangeLabel(dateFrom, dateTo)}`}
              title={dateRangeLabel(dateFrom, dateTo)}
              className={`payment-history-date-trigger app-press ${
                datePickerOpen ? 'is-open' : ''
              }`}
            >
              <Icon name="calendar" size={17} />
              {(dateFrom || dateTo) && (
                <span className="payment-history-date-dot" aria-hidden="true" />
              )}
            </button>
          </div>

          {datePickerOpen && (
            <div className="payment-history-date-panel">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[12px] font-bold text-slate-700">Date range</p>
                <button
                  type="button"
                  onClick={() => {
                    setDateFrom('')
                    setDateTo('')
                  }}
                  className="text-[11px] font-semibold text-teal-600"
                >
                  Clear
                </button>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <label className="payment-history-date-field">
                  <span>Start</span>
                  <input
                    type="date"
                    value={dateFrom}
                    max={dateTo || undefined}
                    onChange={(event) => setDateFrom(event.target.value)}
                  />
                </label>
                <label className="payment-history-date-field">
                  <span>End</span>
                  <input
                    type="date"
                    value={dateTo}
                    min={dateFrom || undefined}
                    max={dateInputValue(new Date())}
                    onChange={(event) => setDateTo(event.target.value)}
                  />
                </label>
              </div>
              <button
                type="button"
                onClick={() => setDatePickerOpen(false)}
                className="payment-history-date-apply app-press"
              >
                Apply
              </button>
            </div>
          )}

          <div className="payment-history-chips" role="tablist" aria-label="Transaction filter">
            {TRANSACTION_FILTERS.map((item) => {
              const active = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`payment-history-chip app-press ${active ? 'is-active' : ''}`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <div
            ref={scrollRef}
            className="payment-history-scroll"
            onScroll={handleScroll}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="payment-history-pull"
              style={{
                height: refreshing ? 40 : pullDistance,
                opacity: pullDistance > 0 || refreshing ? 1 : 0,
              }}
              aria-hidden={!refreshing && pullDistance === 0}
            >
              {refreshing ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Icon name="arrow-down" size={16} />
              )}
              <span>
                {refreshing
                  ? 'Updating...'
                  : pullDistance > 48
                    ? 'Release to refresh'
                    : 'Pull to refresh'}
              </span>
            </div>

            {groups.length === 0 ? (
              <div className="payment-history-empty">
                <span className="payment-history-empty__icon" aria-hidden="true">
                  <Icon name={hasFilters ? 'search' : 'wallet'} size={28} strokeWidth={1.6} />
                </span>
                <h2 className="mt-3 text-[16px] font-bold text-slate-800">
                  {hasFilters ? 'No transactions match these filters' : 'No transactions yet'}
                </h2>
                <p className="mt-1 max-w-[240px] text-center text-[12px] leading-relaxed text-slate-500">
                  {hasFilters
                    ? 'Try adjusting your search or date range.'
                    : 'Once you make your first payment, all your transactions will appear here.'}
                </p>
                {hasFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="payment-history-empty__button app-press"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            ) : (
              groups.map((group) => (
                <section key={group.key} className="payment-history-group">
                  <div className="payment-history-group__label">
                    <span>{group.label}</span>
                    <span>{group.transactions.length} transactions</span>
                  </div>
                  <div className="payment-history-group__panel">
                    {group.transactions.map((transaction) => (
                      <PaymentRow
                        key={transaction.id}
                        transaction={transaction}
                        cashback={findCashbackForPayment(transactions, transaction)}
                        fiatCurrency={fiatCurrency}
                        onClick={() => setSelectedId(transaction.id)}
                        compact
                      />
                    ))}
                  </div>
                </section>
              ))
            )}

            {hasMore && (
              <div className="payment-history-loader">
                {loadingMore ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Loading more
                  </>
                ) : (
                  <span>Scroll for more</span>
                )}
              </div>
            )}

            <div className="h-6" />
          </div>
        </div>

        {selected && (
          <TransactionDetailSheet
            transaction={selected}
            cashback={selectedCashback}
            fiatCurrency={fiatCurrency}
            onClose={() => setSelectedId(null)}
          />
        )}
      </div>
    </Portal>
  )
}
