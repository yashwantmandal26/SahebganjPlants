'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth';
import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc } from 'firebase/firestore';
import { LogIn, LogOut, Plus, Pencil, Trash2, Upload, Shield, ImageIcon } from 'lucide-react';

import { compressImageToUnder200KB, fileToDataUrl } from '@/lib/image';
import { auth, db, isFirebaseConfigured } from '@/lib/firebase';
import { navigationCategories } from '@/lib/demo-data';
import type { PlantCategory, PlantProduct } from '@/lib/types';

const emptyForm = {
  name: '',
  price: '',
  category: 'Indoor plants' as PlantCategory,
  imageFile: null as File | null,
};

export function AdminPanel() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState('');
  const [plants, setPlants] = useState<PlantProduct[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingPlant, setEditingPlant] = useState<PlantProduct | null>(null);
  const [saving, setSaving] = useState(false);
  const [savingError, setSavingError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (!auth) {
      setAuthLoading(false);
      return;
    }

    return onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!currentUser || !db) {
      setPlants([]);
      return;
    }

    const plantsQuery = query(collection(db, 'plants'), orderBy('name', 'asc'));
    return onSnapshot(plantsQuery, (snapshot) => {
      setPlants(
        snapshot.docs.map((document) => ({
          id: document.id,
          name: document.data().name ?? '',
          price: Number(document.data().price ?? 0),
          category: (document.data().category ?? 'Indoor plants') as PlantCategory,
          imageUrl: document.data().imageUrl ?? '',
          description: document.data().description ?? '',
        })),
      );
    });
  }, [currentUser]);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingPlant(null);
    setSavingError('');
  };

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!auth) {
      setAuthError('Add Firebase environment variables first.');
      return;
    }

    setAuthError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Sign in failed.');
    }
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm((current) => ({ ...current, imageFile: event.target.files?.[0] ?? null }));
  };

  const prepareImage = async (file: File) => {
    const compressed = await compressImageToUnder200KB(file);
    const imageUrl = await fileToDataUrl(compressed);
    return { imageUrl };
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!db) {
      setSavingError('Firebase Firestore is not configured.');
      return;
    }

    setSaving(true);
    setSavingError('');
    setSuccessMessage('');

    try {
      let imageUrl = editingPlant?.imageUrl ?? '';

      if (form.imageFile) {
        const uploaded = await prepareImage(form.imageFile);
        imageUrl = uploaded.imageUrl;
      }

      if (!imageUrl) {
        throw new Error('Please upload a product image.');
      }

      const payload = {
        name: form.name.trim(),
        price: Number(form.price),
        category: form.category,
        imageUrl,
        description: `${form.category} plant from SahebjanjPlants`,
      };

      if (editingPlant) {
        await updateDoc(doc(db, 'plants', editingPlant.id), payload);
        setSuccessMessage('Plant updated successfully.');
      } else {
        await addDoc(collection(db, 'plants'), payload);
        setSuccessMessage('Plant added successfully.');
      }

      resetForm();
    } catch (error) {
      setSavingError(error instanceof Error ? error.message : 'Unable to save plant.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (plant: PlantProduct) => {
    setEditingPlant(plant);
    setForm({
      name: plant.name,
      price: String(plant.price),
      category: plant.category,
      imageFile: null,
    });
    setSavingError('');
    setSuccessMessage('');
  };

  const handleDelete = async (plant: PlantProduct) => {
    if (!db) {
      return;
    }

    const shouldDelete = window.confirm(`Delete ${plant.name}?`);
    if (!shouldDelete) {
      return;
    }

    await deleteDoc(doc(db, 'plants', plant.id));
  };

  if (authLoading) {
    return <div className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_top_left,rgba(26,54,20,0.08),transparent_28%),linear-gradient(180deg,#ffffff,#f7f4ee)] px-4 text-center text-slate-600">Loading admin panel...</div>;
  }

  if (!isFirebaseConfigured() || !auth || !db) {
    return (
      <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(26,54,20,0.08),transparent_28%),linear-gradient(180deg,#ffffff,#f7f4ee)] px-4 py-10 text-slate-950 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-[2.25rem] border border-white/70 bg-white/90 p-8 shadow-[0_24px_70px_rgba(17,17,17,0.10)] backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-forest-900">Admin setup</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">Firebase configuration is required.</h1>
          <p className="mt-4 max-w-2xl text-slate-600">Set the Firebase environment variables for Auth and Firestore to enable the protected admin route and product CRUD.</p>
          <div className="mt-6 rounded-[1.75rem] bg-forest-900 p-5 text-sm leading-7 text-white/90 shadow-[0_16px_40px_rgba(26,54,20,0.18)]">
            <p>Required variables:</p>
            <p>NEXT_PUBLIC_FIREBASE_API_KEY</p>
            <p>NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN</p>
            <p>NEXT_PUBLIC_FIREBASE_PROJECT_ID</p>
            <p>NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID</p>
            <p>NEXT_PUBLIC_FIREBASE_APP_ID</p>
          </div>
        </div>
      </main>
    );
  }

  if (!currentUser) {
    return (
      <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(26,54,20,0.09),transparent_26%),linear-gradient(180deg,#ffffff,#f7f4ee)] px-4 py-10 text-slate-950 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 p-8 text-white shadow-[0_24px_70px_rgba(26,54,20,0.18)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.06),transparent_30%)]" />
            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/70">Protected route</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight">SahebjanjPlants Admin</h1>
              <p className="mt-4 max-w-xl text-white/80">Sign in with Firebase Email/Password Authentication to manage the nursery catalog, compress uploads under 200KB, and publish plant listings to Firestore.</p>
            </div>
            <div className="relative mt-8 grid gap-3 text-sm text-white/80 sm:grid-cols-2">
              {['Mobile-friendly dashboard', 'Firestore collection: plants', 'Image compression before save', 'WhatsApp-first storefront sync'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">{item}</div>
              ))}
            </div>
          </section>

          <section className="rounded-[2.25rem] border border-white/70 bg-white p-8 shadow-[0_24px_70px_rgba(17,17,17,0.10)]">
            <div className="flex items-center gap-3 text-forest-900">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest-900 text-white shadow-[0_14px_30px_rgba(26,54,20,0.18)]">
                <Shield className="h-6 w-6" />
              </span>
              <p className="text-sm font-semibold uppercase tracking-[0.3em]">Admin login</p>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">Welcome back</h2>
            <p className="mt-2 text-slate-600">Use your Firebase admin credentials to continue.</p>
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <label className="block space-y-2 text-sm font-medium text-slate-800">
                Email
                <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required className="w-full rounded-2xl border border-black/10 bg-slate-50 px-4 py-3 outline-none transition focus:border-forest-900 focus:bg-white" />
              </label>
              <label className="block space-y-2 text-sm font-medium text-slate-800">
                Password
                <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" required className="w-full rounded-2xl border border-black/10 bg-slate-50 px-4 py-3 outline-none transition focus:border-forest-900 focus:bg-white" />
              </label>
              {authError ? <p className="text-sm text-rose-600">{authError}</p> : null}
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-forest-900 to-forest-800 px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(26,54,20,0.18)] transition hover:-translate-y-0.5 hover:from-slate-950 hover:to-forest-900">
                <LogIn className="h-4 w-4" />
                Sign in
              </button>
            </form>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(26,54,20,0.08),transparent_26%),linear-gradient(180deg,#ffffff,#f7f4ee)] px-4 py-6 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-4 rounded-[2.25rem] border border-white/70 bg-white/90 p-5 shadow-[0_20px_60px_rgba(17,17,17,0.08)] backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-forest-900">Protected dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">Plant inventory manager</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => auth && signOut(auth)} className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-black/5">
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[1.75rem] bg-gradient-to-br from-forest-950 to-forest-800 p-5 text-white shadow-[0_18px_45px_rgba(26,54,20,0.18)]">
            <p className="text-sm uppercase tracking-[0.3em] text-white/70">Products</p>
            <h2 className="mt-3 text-4xl font-semibold">{plants.length}</h2>
          </div>
          <div className="rounded-[1.75rem] border border-white/70 bg-white p-5 shadow-[0_18px_45px_rgba(17,17,17,0.08)]">
            <p className="text-sm uppercase tracking-[0.3em] text-forest-900">Categories</p>
            <h2 className="mt-3 text-4xl font-semibold text-slate-950">{navigationCategories.length}</h2>
          </div>
          <div className="rounded-[1.75rem] border border-white/70 bg-white p-5 shadow-[0_18px_45px_rgba(17,17,17,0.08)]">
            <p className="text-sm uppercase tracking-[0.3em] text-forest-900">Upload rule</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">Images compressed under 200KB</h2>
          </div>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <form onSubmit={handleSave} className="rounded-[2.25rem] border border-white/70 bg-white p-6 shadow-[0_20px_60px_rgba(17,17,17,0.08)]">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-forest-900 to-forest-800 text-white shadow-[0_14px_30px_rgba(26,54,20,0.18)]">
                <Plus className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-forest-900">{editingPlant ? 'Edit plant' : 'Add product'}</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">{editingPlant ? 'Update catalog item' : 'Create a new product listing'}</h2>
              </div>
            </div>

            <div className="mt-6 grid gap-4">
              <label className="space-y-2 text-sm font-medium text-slate-800">
                Name
                <input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} required className="w-full rounded-2xl border border-black/10 bg-slate-50 px-4 py-3 outline-none transition focus:border-forest-900 focus:bg-white" />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-800">
                Price
                <input value={form.price} onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))} type="number" min="1" required className="w-full rounded-2xl border border-black/10 bg-slate-50 px-4 py-3 outline-none transition focus:border-forest-900 focus:bg-white" />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-800">
                Category
                <select value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value as PlantCategory }))} className="w-full rounded-2xl border border-black/10 bg-slate-50 px-4 py-3 outline-none transition focus:border-forest-900 focus:bg-white">
                  {navigationCategories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-800">
                Image upload
                <div className="rounded-2xl border border-dashed border-black/15 bg-gradient-to-r from-forest-900/5 to-white p-4">
                  <input type="file" accept="image/*" onChange={handleImageChange} className="w-full text-sm text-slate-700" />
                  <p className="mt-2 text-xs text-slate-500">The selected image will be compressed and saved directly in Firestore as a data URL.</p>
                </div>
              </label>
            </div>

            {savingError ? <p className="mt-4 text-sm text-rose-600">{savingError}</p> : null}
            {successMessage ? <p className="mt-4 text-sm text-emerald-600">{successMessage}</p> : null}

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-forest-900 to-forest-800 px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(26,54,20,0.18)] transition hover:-translate-y-0.5 hover:from-slate-950 hover:to-forest-900 disabled:cursor-not-allowed disabled:opacity-70">
                <Upload className="h-4 w-4" />
                {saving ? 'Saving...' : editingPlant ? 'Update product' : 'Add product'}
              </button>
              {editingPlant ? (
                <button type="button" onClick={resetForm} className="rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-black/5">
                  Cancel edit
                </button>
              ) : null}
            </div>
          </form>

          <section className="rounded-[2.25rem] border border-white/70 bg-white p-6 shadow-[0_20px_60px_rgba(17,17,17,0.08)]">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-forest-900/10 text-forest-900">
                <ImageIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-forest-900">Inventory</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">All plants in Firestore</h2>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-y-3 text-left">
                <thead>
                  <tr className="text-xs uppercase tracking-[0.25em] text-slate-500">
                    <th className="px-4">Plant</th>
                    <th className="px-4">Category</th>
                    <th className="px-4">Price</th>
                    <th className="px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {plants.map((plant) => (
                    <tr key={plant.id} className="rounded-3xl bg-gradient-to-r from-forest-900/5 via-white to-white align-middle shadow-sm">
                      <td className="rounded-l-3xl px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={plant.imageUrl} alt={plant.name} className="h-12 w-12 rounded-2xl object-cover" />
                          <div>
                            <p className="font-semibold text-slate-950">{plant.name}</p>
                            <p className="text-xs text-slate-500">plants/{plant.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">{plant.category}</td>
                      <td className="px-4 py-3 text-sm font-semibold text-slate-950">₹{plant.price}</td>
                      <td className="rounded-r-3xl px-4 py-3">
                        <div className="flex gap-2">
                          <button type="button" onClick={() => handleEdit(plant)} className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-white">
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button type="button" onClick={() => handleDelete(plant)} className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-rose-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-rose-50">
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {plants.length === 0 ? <div className="rounded-3xl border border-dashed border-black/10 p-8 text-center text-slate-600">No plants yet. Add your first product above.</div> : null}
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
