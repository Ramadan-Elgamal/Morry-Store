import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { generateSlug, CATEGORY_LABELS, AGE_RANGES } from '@/lib/utils'
import { ArrowLeft, Save, Loader2, Upload, X } from 'lucide-react'

const emptyForm = {
  name: '',
  name_ar: '',
  slug: '',
  description: '',
  description_ar: '',
  price: '',
  category: 'puzzle',
  category_ar: '',
  age_range: '3-5',
  age_range_ar: '',
  stock_quantity: '',
  is_featured: false,
  is_active: true,
}

export default function AdminProductFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [images, setImages] = useState([])

  useEffect(() => {
    if (isEdit) {
      setLoading(true)
      supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()
        .then(({ data }) => {
          if (data) {
            setForm({
              name: data.name,
              name_ar: data.name_ar || '',
              slug: data.slug,
              description: data.description || '',
              description_ar: data.description_ar || '',
              price: data.price,
              category: data.category,
              category_ar: data.category_ar || '',
              age_range: data.age_range || '3-5',
              age_range_ar: data.age_range_ar || '',
              stock_quantity: data.stock_quantity,
              is_featured: data.is_featured,
              is_active: data.is_active,
            })
            setImages(data.images || [])
          }
          setLoading(false)
        })
    }
  }, [id, isEdit])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm((f) => ({
      ...f,
      [name]: type === 'checkbox' ? checked : value,
      ...(name === 'name' && !isEdit ? { slug: generateSlug(value) } : {}),
    }))
  }

  async function handleImageUpload(e) {
    const files = Array.from(e.target.files)
    if (!files.length) return
    setUploading(true)
    try {
      const urls = await Promise.all(
        files.map(async (file) => {
          const ext = file.name.split('.').pop() || 'png'
          const cleanBaseName = file.name
            .substring(0, file.name.lastIndexOf('.'))
            .replace(/[^a-zA-Z0-9_-]/g, '')
            .slice(0, 30) || 'image'
          const randomStr = Math.random().toString(36).substring(2, 8)
          const fileName = `${Date.now()}-${cleanBaseName}-${randomStr}.${ext}`

          const { error } = await supabase.storage
            .from('product-images')
            .upload(fileName, file)
          if (error) throw error
          const { data } = supabase.storage.from('product-images').getPublicUrl(fileName)
          return data.publicUrl
        })
      )
      setImages((prev) => [...prev, ...urls])
    } catch (err) {
      const errMsg = err.message || 'Unknown error'
      if (errMsg.toLowerCase().includes('bucket not found') || errMsg.toLowerCase().includes('resource was not found')) {
        setError('Image upload failed: Bucket "product-images" not found. Please run supabase/storage_setup.sql in your Supabase SQL Editor.')
      } else {
        setError('Image upload failed: ' + errMsg)
      }
    } finally {
      setUploading(false)
    }
  }

  async function handleRemoveImage(indexToRemove, urlToRemove) {
    setImages((prev) => prev.filter((_, idx) => idx !== indexToRemove))
    try {
      if (urlToRemove && urlToRemove.includes('/product-images/')) {
        const fileName = decodeURIComponent(urlToRemove.split('/product-images/')[1]?.split('?')[0] || '')
        if (fileName) {
          await supabase.storage.from('product-images').remove([fileName])
        }
      }
    } catch (err) {
      console.warn('Failed to delete orphaned image from storage:', err)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock_quantity: Number(form.stock_quantity),
        images,
      }
      if (isEdit) {
        const { error } = await supabase.from('products').update(payload).eq('id', id)
        if (error) throw error
      } else {
        const { error } = await supabase.from('products').insert([payload])
        if (error) throw error
      }
      navigate('/admin/products')
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 size={32} className="animate-spin" style={{ color: 'var(--morry-primary)' }} />
      </div>
    )
  }

  return (
    <div className="max-w-2xl">
      <button
        onClick={() => navigate('/admin/products')}
        className="flex items-center gap-2 text-sm font-semibold mb-6 hover:text-[var(--morry-primary)] transition-colors"
        style={{ color: 'var(--morry-on-surface-variant)' }}
      >
        <ArrowLeft size={16} /> Back to Products
      </button>

      <h1 className="text-2xl font-bold mb-6" style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        {isEdit ? 'Edit Product' : 'New Product'}
      </h1>

      {error && (
        <div className="mb-4 px-4 py-3 rounded-xl text-sm" style={{ background: 'var(--morry-error-container)', color: 'var(--morry-on-error-container)' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--morry-on-surface)' }}>Product Name (EN) *</label>
            <input name="name" value={form.name} onChange={handleChange} required
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
              style={{ background: 'var(--morry-surface-lowest)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--morry-on-surface)' }}>Product Name (AR)</label>
            <input name="name_ar" value={form.name_ar} onChange={handleChange} dir="rtl"
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
              style={{ background: 'var(--morry-surface-lowest)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
            />
          </div>
        </div>

        {/* Slug */}
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--morry-on-surface)' }}>Slug</label>
          <input name="slug" value={form.slug} onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border text-sm font-mono focus:outline-none focus:ring-2"
            style={{ background: 'var(--morry-surface-container)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface-variant)' }}
          />
        </div>

        {/* Description */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--morry-on-surface)' }}>Description (EN)</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={4}
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 resize-none"
              style={{ background: 'var(--morry-surface-lowest)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--morry-on-surface)' }}>Description (AR)</label>
            <textarea name="description_ar" value={form.description_ar} onChange={handleChange} rows={4} dir="rtl"
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 resize-none"
              style={{ background: 'var(--morry-surface-lowest)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
            />
          </div>
        </div>

        {/* Price + Stock */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--morry-on-surface)' }}>Price (ج.م) *</label>
            <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} required
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
              style={{ background: 'var(--morry-surface-lowest)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--morry-on-surface)' }}>Stock Quantity *</label>
            <input name="stock_quantity" type="number" min="0" value={form.stock_quantity} onChange={handleChange} required
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
              style={{ background: 'var(--morry-surface-lowest)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
            />
          </div>
        </div>

        {/* Category */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--morry-on-surface)' }}>Category (EN / System) *</label>
            <select name="category" value={form.category} onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
              style={{ background: 'var(--morry-surface-lowest)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
            >
              {Object.entries(CATEGORY_LABELS).map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--morry-on-surface)' }}>Category (AR Display)</label>
            <input name="category_ar" value={form.category_ar} onChange={handleChange} dir="rtl" placeholder="e.g. أحجية"
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
              style={{ background: 'var(--morry-surface-lowest)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
            />
          </div>
        </div>

        {/* Age Range */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--morry-on-surface)' }}>Age Range (EN) *</label>
            <select name="age_range" value={form.age_range} onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
              style={{ background: 'var(--morry-surface-lowest)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
            >
              {AGE_RANGES.map((r) => <option key={r} value={r}>{r} years</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--morry-on-surface)' }}>Age Range (AR)</label>
            <input name="age_range_ar" value={form.age_range_ar} onChange={handleChange} dir="rtl" placeholder="e.g. ٥-٣ سنوات"
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
              style={{ background: 'var(--morry-surface-lowest)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
            />
          </div>
        </div>

        {/* Toggles */}
        <div className="flex items-center gap-6">
          {['is_featured', 'is_active'].map((field) => (
            <label key={field} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name={field} checked={form[field]} onChange={handleChange}
                className="w-4 h-4 rounded accent-[var(--morry-primary)]"
              />
              <span className="text-sm font-semibold" style={{ color: 'var(--morry-on-surface)' }}>
                {field === 'is_featured' ? 'Featured' : 'Active'}
              </span>
            </label>
          ))}
        </div>

        {/* Images */}
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--morry-on-surface)' }}>Product Images</label>
          <label
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-dashed cursor-pointer w-fit text-sm font-semibold transition-colors hover:border-[var(--morry-primary)] hover:text-[var(--morry-primary)]"
            style={{ borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface-variant)' }}
          >
            {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
            {uploading ? 'Uploading...' : 'Upload Images'}
            <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" disabled={uploading} />
          </label>
          {images.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-3">
              {images.map((url, i) => (
                <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden" style={{ boxShadow: 'var(--morry-shadow-sm)' }}>
                  <img src={url} alt={`Product ${i + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(i, url)}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 text-white flex items-center justify-center"
                  >
                    <X size={10} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-semibold transition-all hover:scale-105 active:scale-95 disabled:opacity-60"
          style={{ background: 'var(--morry-primary)' }}
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {saving ? 'Saving...' : (isEdit ? 'Save Changes' : 'Create Product')}
        </button>
      </form>
    </div>
  )
}
