"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveExperienceAction, savePostAction } from "@/features/studio/actions";
import { initialStudioActionState } from "@/features/studio/state";

function ActionMessage({
  state,
}: {
  state: typeof initialStudioActionState;
}) {
  if (!state.message) {
    return null;
  }

  return (
    <p
      className={
        state.status === "success"
          ? "text-sm font-medium text-success"
          : "text-sm font-medium text-danger"
      }
      aria-live="polite"
    >
      {state.message}
    </p>
  );
}

export function PostStudioForm() {
  const [state, action, pending] = useActionState(
    savePostAction,
    initialStudioActionState,
  );

  return (
    <form action={action} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="post-admin-key">Admin key</Label>
        <Input id="post-admin-key" name="adminKey" type="password" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="title">Judul</Label>
        <Input id="title" name="title" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="slug">Slug</Label>
        <Input id="slug" name="slug" placeholder="otomatis dari judul" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="excerpt">Excerpt</Label>
        <Textarea id="excerpt" name="excerpt" rows={3} required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="content">Konten</Label>
        <Textarea id="content" name="content" rows={10} required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="coverImageUrl">Cover image URL</Label>
        <Input id="coverImageUrl" name="coverImageUrl" type="url" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="tags">Tags</Label>
        <Input id="tags" name="tags" placeholder="Next.js, Tips, Workflow" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="status">Status</Label>
        <select
          id="status"
          name="status"
          className="h-11 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/20"
          defaultValue="PUBLISHED"
        >
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Draft</option>
        </select>
      </div>
      <label className="flex items-center gap-3 text-sm font-medium">
        <input name="featured" type="checkbox" className="h-4 w-4 accent-primary" />
        Featured
      </label>
      <ActionMessage state={state} />
      <Button type="submit" disabled={pending}>
        {pending ? "Menyimpan..." : "Simpan artikel"}
      </Button>
    </form>
  );
}

export function ExperienceStudioForm() {
  const [state, action, pending] = useActionState(
    saveExperienceAction,
    initialStudioActionState,
  );

  return (
    <form action={action} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="experience-admin-key">Admin key</Label>
        <Input id="experience-admin-key" name="adminKey" type="password" required />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="role">Role</Label>
          <Input id="role" name="role" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" required />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="experience-slug">Slug</Label>
          <Input id="experience-slug" name="slug" placeholder="otomatis" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="employmentType">Employment type</Label>
          <Input id="employmentType" name="employmentType" defaultValue="Full-time" />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="grid gap-2">
          <Label htmlFor="location">Location</Label>
          <Input id="location" name="location" defaultValue="Remote" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="startDate">Start</Label>
          <Input id="startDate" name="startDate" type="month" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="endDate">End</Label>
          <Input id="endDate" name="endDate" type="month" />
        </div>
      </div>
      <div className="flex flex-wrap gap-4">
        <label className="flex items-center gap-3 text-sm font-medium">
          <input
            name="isCurrent"
            type="checkbox"
            className="h-4 w-4 accent-primary"
            defaultChecked
          />
          Current
        </label>
        <label className="flex items-center gap-3 text-sm font-medium">
          <input
            name="isRemote"
            type="checkbox"
            className="h-4 w-4 accent-primary"
            defaultChecked
          />
          Remote
        </label>
        <label className="flex items-center gap-3 text-sm font-medium">
          <input
            name="published"
            type="checkbox"
            className="h-4 w-4 accent-primary"
            defaultChecked
          />
          Published
        </label>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="summary">Summary</Label>
        <Textarea id="summary" name="summary" rows={4} required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="highlights">Highlights</Label>
        <Textarea id="highlights" name="highlights" rows={5} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="technologies">Technologies</Label>
        <Input id="technologies" name="technologies" placeholder="Next.js, Prisma" />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="grid gap-2">
          <Label htmlFor="logoUrl">Logo URL</Label>
          <Input id="logoUrl" name="logoUrl" type="url" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="experienceCoverImageUrl">Cover image URL</Label>
          <Input id="experienceCoverImageUrl" name="coverImageUrl" type="url" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="websiteUrl">Website URL</Label>
          <Input id="websiteUrl" name="websiteUrl" type="url" />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="order">Order</Label>
        <Input id="order" name="order" type="number" defaultValue="1" min="0" />
      </div>
      <ActionMessage state={state} />
      <Button type="submit" disabled={pending}>
        {pending ? "Menyimpan..." : "Simpan pengalaman"}
      </Button>
    </form>
  );
}
