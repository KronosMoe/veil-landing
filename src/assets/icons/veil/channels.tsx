/* eslint-disable react-refresh/only-export-components -- generated icon registry exports maps alongside the component. */
import { forwardRef } from 'react'
import type { IconProps, VeilIcon } from './createIcon'
import {
  ChatIcon,
  ChatProtectedIcon,
  ThreadIcon,
  ThreadProtectedIcon,
  VoiceIcon,
  VoiceProtectedIcon,
  TodoIcon,
  TodoProtectedIcon,
  BlogIcon,
  BlogProtectedIcon,
  ForumIcon,
  ForumProtectedIcon,
  WhiteboardIcon,
  WhiteboardProtectedIcon,
} from './line'
import {
  ChatIconSolid,
  ChatProtectedIconSolid,
  ThreadIconSolid,
  ThreadProtectedIconSolid,
  VoiceIconSolid,
  VoiceProtectedIconSolid,
  TodoIconSolid,
  TodoProtectedIconSolid,
  BlogIconSolid,
  BlogProtectedIconSolid,
  ForumIconSolid,
  ForumProtectedIconSolid,
  WhiteboardIconSolid,
  WhiteboardProtectedIconSolid,
} from './solid'

/** Keys from channelIconMap.ts and ChannelTypeIcon.tsx. */
export type ChannelType =
  | 'text'
  | 'thread'
  | 'voice'
  | 'todo'
  | 'blog'
  | 'forum'
  | 'forumPost'
  | 'whiteboard'
  | 'chat'
  | 'meeting'

export const channelIconMap: Record<ChannelType, VeilIcon> = {
  text: ChatIcon,
  thread: ThreadIcon,
  voice: VoiceIcon,
  todo: TodoIcon,
  blog: BlogIcon,
  forum: ForumIcon,
  forumPost: ThreadIcon,
  whiteboard: WhiteboardIcon,
  chat: ChatIcon,
  meeting: VoiceIcon,
}

export const protectedChannelIconMap: Record<ChannelType, VeilIcon> = {
  text: ChatProtectedIcon,
  thread: ThreadProtectedIcon,
  voice: VoiceProtectedIcon,
  todo: TodoProtectedIcon,
  blog: BlogProtectedIcon,
  forum: ForumProtectedIcon,
  forumPost: ThreadProtectedIcon,
  whiteboard: WhiteboardProtectedIcon,
  chat: ChatProtectedIcon,
  meeting: VoiceProtectedIcon,
}

const solidMap: Record<ChannelType, VeilIcon> = {
  text: ChatIconSolid,
  thread: ThreadIconSolid,
  voice: VoiceIconSolid,
  todo: TodoIconSolid,
  blog: BlogIconSolid,
  forum: ForumIconSolid,
  forumPost: ThreadIconSolid,
  whiteboard: WhiteboardIconSolid,
  chat: ChatIconSolid,
  meeting: VoiceIconSolid,
}

const protectedSolidMap: Record<ChannelType, VeilIcon> = {
  text: ChatProtectedIconSolid,
  thread: ThreadProtectedIconSolid,
  voice: VoiceProtectedIconSolid,
  todo: TodoProtectedIconSolid,
  blog: BlogProtectedIconSolid,
  forum: ForumProtectedIconSolid,
  forumPost: ThreadProtectedIconSolid,
  whiteboard: WhiteboardProtectedIconSolid,
  chat: ChatProtectedIconSolid,
  meeting: VoiceProtectedIconSolid,
}

export interface ChannelIconProps extends IconProps {
  type: ChannelType
  /** Adds the padlock. */
  protected?: boolean
  /** Filled version, for the selected channel. */
  solid?: boolean
}

export const ChannelIcon = /*#__PURE__*/ forwardRef<SVGSVGElement, ChannelIconProps>(function ChannelIcon(
  { type, protected: isProtected = false, solid = false, ...props },
  ref,
) {
  const maps = solid
    ? { protected: protectedSolidMap, plain: solidMap }
    : { protected: protectedChannelIconMap, plain: channelIconMap }
  const Icon = (isProtected ? maps.protected : maps.plain)[type]
  return <Icon ref={ref} {...props} />
})
