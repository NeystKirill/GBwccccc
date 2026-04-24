import ContactSubmission from '../models/ContactSubmission.js'
import { getPagination, paginationMeta } from '../utils/paginate.js'

export async function list(query) {
  const { page, limit, offset } = getPagination(query)
  const filter = {}

  if (query.status && query.status !== 'all') {
    filter.status = query.status
  }
  
  if (query.search) {
    filter.$or = [
      { name: { $regex: query.search, $options: 'i' } },
      { email: { $regex: query.search, $options: 'i' } },
      { subject: { $regex: query.search, $options: 'i' } },
      { company: { $regex: query.search, $options: 'i' } }
    ]
  }

  const total = await ContactSubmission.countDocuments(filter)
  const items = await ContactSubmission.find(filter)
    .sort({ created_at: -1 })
    .limit(limit)
    .skip(offset)

  const statsRes = await ContactSubmission.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } }
  ])
  
  const stats = { new: 0, read: 0, archived: 0 }
  statsRes.forEach(r => { 
    if (r._id in stats) stats[r._id] = r.count 
  })

  return { items, pagination: paginationMeta(total, page, limit), stats }
}

export async function getById(id) {
  return await ContactSubmission.findById(id)
}

export async function send(data) {
  return await ContactSubmission.create(data)
}

export async function create(data) {
  return await ContactSubmission.create(data)
}

export async function updateStatus(id, status) {
  return await ContactSubmission.findByIdAndUpdate(id, { status }, { new: true })
}

export async function remove(id) {
  await ContactSubmission.findByIdAndDelete(id)
}
