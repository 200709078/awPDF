import type { Tool, ToolContext, ToolGroup } from '../tools/tool'

export function shortcutOf(event: KeyboardEvent): string {
  return `${event.ctrlKey || event.metaKey ? 'ctrl+' : ''}${event.key.toLowerCase()}`
}

const MENU_LABEL = 'Diğer Araçlar'
const MENU_ICON = '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>'
/** While the menu is open its button shows a cross, which closes it (the user's wish, 2026-11-06). */
const CLOSE_LABEL = 'Menüyü Kapat'
const CLOSE_ICON = '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>'
/** Space left under the open menu, so its shadow and rounded end stay on screen. */
const MENU_SCREEN_MARGIN_PX = 8

function emptyButton(id: string, label: string, icon: string): HTMLButtonElement {
  const button = document.createElement('button')
  button.type = 'button'
  button.id = id
  button.className = 'toolbar__button'
  button.title = label
  button.setAttribute('aria-label', label)
  button.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"'
    + ` stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>`
  return button
}

function toolButton(tool: Tool, context: ToolContext): HTMLButtonElement {
  const button = emptyButton(`tool-${tool.id}`, tool.label, tool.icon)
  const label = document.createElement('span')
  label.className = 'toolbar__label'
  label.textContent = tool.label
  button.append(label)
  button.addEventListener('click', () => tool.run(context))
  return button
}

/** The ▾ after a group's icon on the row. */
const CARET = '<svg class="toolbar__caret" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" aria-hidden="true">'
  + '<path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'

interface GroupItem {
  readonly group: ToolGroup
  readonly element: HTMLDivElement
  readonly button: HTMLButtonElement
  readonly panel: HTMLDivElement
  readonly members: { tool: Tool, button: HTMLButtonElement }[]
}

function groupElement(group: ToolGroup): GroupItem {
  const element = document.createElement('div')
  element.id = `group-${group.id}`
  element.className = 'toolbar__group'
  const button = emptyButton(`group-${group.id}-button`, group.label, group.icon)
  button.classList.add('toolbar__group-button')
  const label = document.createElement('span')
  label.className = 'toolbar__label'
  label.textContent = group.label
  button.append(label)
  button.insertAdjacentHTML('beforeend', CARET)
  const panel = document.createElement('div')
  panel.id = `group-${group.id}-panel`
  panel.className = 'toolbar__panel'
  panel.setAttribute('role', 'group')
  panel.setAttribute('aria-label', group.label)
  panel.hidden = true
  button.setAttribute('aria-haspopup', 'true')
  button.setAttribute('aria-expanded', 'false')
  button.setAttribute('aria-controls', panel.id)
  element.append(button, panel)
  return { group, element, button, panel, members: [] }
}

interface OverflowMenu {
  fit(): void
  /** False when it was not open. */
  close(): boolean
}

/**
 * Keeps the toolbar on one line: the buttons that do not fit move, from the last one back, into a
 * menu at the row's end, where the styles show their names. They stay the same elements, so their
 * pressed and disabled states and their IDs need no second copy. A resize redoes this by itself.
 */
function mountOverflowMenu(root: HTMLElement, items: readonly HTMLElement[], rowEnd: HTMLElement,
  fixed: readonly HTMLButtonElement[] = [], groups: readonly GroupItem[] = []): OverflowMenu {
  const toggle = emptyButton('toolbarMenuButton', MENU_LABEL, MENU_ICON)
  const menu = document.createElement('div')
  menu.id = 'toolbarMenu'
  menu.className = 'toolbar__menu'
  toggle.setAttribute('aria-controls', menu.id)
  root.append(toggle, menu)

  const icon = toggle.querySelector('svg')!
  const inMenu = (item: GroupItem) => menu.contains(item.element)
  /** A group on the row opens under its button, kept on screen; in the menu it opens in place. */
  const setGroupOpen = (item: GroupItem, open: boolean) => {
    item.panel.hidden = !open
    item.button.setAttribute('aria-expanded', String(open))
    item.element.classList.toggle('is-open', open)
    item.panel.style.left = item.panel.style.top = item.panel.style.maxHeight = ''
    if (!open || inMenu(item)) return
    const box = item.button.getBoundingClientRect()
    const top = box.bottom + 4
    item.panel.style.top = `${top}px`
    item.panel.style.maxHeight = `${window.innerHeight - top - MENU_SCREEN_MARGIN_PX}px`
    const width = item.panel.getBoundingClientRect().width
    const left = Math.min(box.left, document.documentElement.clientWidth - width - MENU_SCREEN_MARGIN_PX)
    item.panel.style.left = `${Math.max(MENU_SCREEN_MARGIN_PX, left)}px`
  }
  const closeGroups = (except?: GroupItem) => {
    let closed = false
    for (const item of groups) {
      if (item === except || item.panel.hidden) continue
      setGroupOpen(item, false)
      closed = true
    }
    return closed
  }
  const setOpen = (open: boolean) => {
    if (!open) groups.filter(inMenu).forEach(item => setGroupOpen(item, false))
    menu.hidden = !open
    toggle.setAttribute('aria-expanded', String(open))
    const label = open ? CLOSE_LABEL : MENU_LABEL
    toggle.title = label
    toggle.setAttribute('aria-label', label)
    icon.innerHTML = open ? CLOSE_ICON : MENU_ICON
    if (open) menu.style.maxHeight = `${window.innerHeight - root.getBoundingClientRect().bottom - MENU_SCREEN_MARGIN_PX}px`
  }
  // Items that always live in the menu (Hakkında) sit at its end and keep the button shown.
  const fit = () => {
    closeGroups()
    setOpen(false)
    toggle.hidden = fixed.length === 0
    rowEnd.before(...items)
    menu.append(...fixed)
    if (root.scrollWidth <= root.clientWidth) return
    toggle.hidden = false
    for (let index = items.length - 1; index >= 0 && root.scrollWidth > root.clientWidth; index--) {
      menu.prepend(items[index])
    }
  }

  toggle.addEventListener('click', () => {
    closeGroups()
    setOpen(menu.hidden === true)
  })
  for (const item of groups) {
    item.button.addEventListener('click', () => {
      const opening = item.panel.hidden === true
      closeGroups(item)
      if (!inMenu(item)) setOpen(false)
      setGroupOpen(item, opening)
    })
    // Bubbles here after the button's own click has run its tool: a choice closes the group.
    item.panel.addEventListener('click', event => {
      if (!(event.target as Element).closest('button')) return
      setGroupOpen(item, false)
      setOpen(false)
    })
  }
  // Bubbles here after the button's own click has run its tool; a group's heading only opens it.
  menu.addEventListener('click', event => {
    const button = (event.target as Element).closest('button')
    if (button && !button.classList.contains('toolbar__group-button')) setOpen(false)
  })
  // In the capture phase, since the page's own handlers may stop a press on the document.
  document.addEventListener('pointerdown', event => {
    const target = event.target as Node
    if (!menu.contains(target) && !toggle.contains(target)) setOpen(false)
    for (const item of groups) {
      if (!item.panel.hidden && !inMenu(item) && !item.element.contains(target)) setGroupOpen(item, false)
    }
  }, true)
  window.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return
    const open = groups.find(item => !item.panel.hidden)
    if (open) {
      setGroupOpen(open, false)
      open.button.focus()
    } else if (!menu.hidden) {
      setOpen(false)
      toggle.focus()
    }
  })
  new ResizeObserver(fit).observe(root)
  fit()
  return {
    fit,
    close: () => {
      const wasOpen = !menu.hidden
      const groupWasOpen = closeGroups()
      setOpen(false)
      return wasOpen || groupWasOpen
    },
  }
}

/** Builds the toolbar and the keyboard shortcuts from the tool list. */
export function mountToolbar(root: HTMLElement, tools: readonly Tool[], context: ToolContext,
  toolGroups: readonly ToolGroup[] = []): Pick<OverflowMenu, 'close'> {
  const supported = tools.filter(tool => tool.isSupported?.(context) ?? true)
  const buttons = supported.filter(tool => tool.inToolbar !== false && !tool.inMenu).map(tool => ({ tool, button: toolButton(tool, context) }))
  const menuOnly = supported.filter(tool => tool.inMenu).map(tool => ({ tool, button: toolButton(tool, context) }))
  // The row's items: a tool's button, or a group's in place of its first tool.
  const groups: GroupItem[] = []
  const items: HTMLElement[] = []
  for (const entry of buttons) {
    const group = toolGroups.find(candidate => candidate.tools.includes(entry.tool.id))
    if (!group) {
      items.push(entry.button)
      continue
    }
    let item = groups.find(candidate => candidate.group === group)
    if (!item) {
      item = groupElement(group)
      groups.push(item)
      items.push(item.element)
    }
    item.members.push(entry)
    item.panel.append(entry.button)
    // Rule 4: the group's button shows the tool used last.
    entry.button.addEventListener('click', () => {
      item!.button.querySelector('svg')!.innerHTML = entry.tool.icon
    })
  }
  const status = document.createElement('button')
  status.type = 'button'
  status.id = 'pageStatus'
  status.className = 'toolbar__status'
  status.title = 'Sayfaya Git'
  status.addEventListener('click', () => supported.find(tool => tool.id === 'goToPage')?.run(context))
  root.append(...items, status)
  const menu = mountOverflowMenu(root, items, status, menuOnly.map(({ button }) => button), groups)

  const canRun = (tool: Tool) => (!tool.needsDocument || context.view.isOpen) && (tool.isAvailable?.(context.view) ?? true)

  const update = () => {
    const { isOpen, pageLabel, pageCount } = context.view
    for (const { tool, button } of [...buttons, ...menuOnly]) {
      button.disabled = !canRun(tool)
      if (tool.isActive) button.setAttribute('aria-pressed', String(tool.isActive(context)))
    }
    // A group with nothing to do is off; one with a tool switched on shows a mark (rule 5).
    for (const { button, members } of groups) {
      button.disabled = members.every(member => member.button.disabled)
      button.classList.toggle('has-state', members.some(({ tool }) => tool.isActive?.(context) ?? false))
    }
    const statusWidth = status.offsetWidth
    status.disabled = !isOpen
    status.textContent = isOpen ? `${pageLabel} / ${pageCount}` : ''
    if (status.offsetWidth !== statusWidth) menu.fit()
  }
  context.view.onChange(update)
  context.sidePanel.onChange(update)
  context.searchBar.onChange(update)
  context.annotateBar.onChange(update)
  context.theme.onChange(update)
  context.platform.onFullscreenChange(update)
  context.regionCapture.onChange(update)
  update()

  window.addEventListener('keydown', event => {
    // Form fields in the document take letters too: an "r" there is text, not a turn.
    const isTyping = (event.target as Element).matches?.('input, textarea, select, [contenteditable]') && !event.ctrlKey && !event.metaKey
    if (isTyping || document.querySelector('dialog[open]')) return
    const shortcut = shortcutOf(event)
    const tool = supported.find(item => item.shortcuts?.includes(shortcut))
    if (!tool || !canRun(tool)) return
    event.preventDefault()
    tool.run(context)
  })
  return menu
}
