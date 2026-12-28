// Queue estimator [2415666]
import { useEffect, useState } from 'react'
import { doc, onSnapshot, updateDoc } from 'firebase/firestore'
import { db } from '../../firebase.js'
import { useAuth } from '../../hooks/useAuth.js'
import { estimateMinutes } from './estimate.js'

function QueueEstimate({ shopId }) {
  const { user } = useAuth()
  const [shop, setShop] = useState(null)
  const [message, setMessage] = useState('')

  // live updates from Firestore
  useEffect(() => {
    return onSnapshot(
      doc(db, 'vendors', shopId),
      (snap) => setShop(snap.data() ?? null),
      () => setShop(null)
    )
  }, [shopId])

  const minutes = estimateMinutes(shop?.prepMinutes, shop?.queueLength ?? 0)
  const isOwner = user && shop?.ownerUid === user.uid

  async function handleSubmit(e) {
    e.preventDefault()
    const form = new FormData(e.target)
    try {
      await updateDoc(doc(db, 'vendors', shopId), {
        prepMinutes: Number(form.get('prepMinutes')),
        queueLength: Number(form.get('queueLength')),
      })
      setMessage('Saved')
    } catch {
      setMessage('Could not save')
    }
  }

  return (
    <div>
      <p className="muted">
        {minutes === null ? 'No estimate yet' : `About ${minutes} minutes`}
      </p>

      {isOwner && (
        <form key={shopId} onSubmit={handleSubmit}>
          <label>
            Minutes per order
            <input name="prepMinutes" type="number" min="1" max="120"
              defaultValue={shop.prepMinutes} required />
          </label>
          <label>
            Orders in queue
            <input name="queueLength" type="number" min="0" max="100"
              defaultValue={shop.queueLength ?? 0} required />
          </label>
          <button type="submit">Save</button>
          <span> {message}</span>
        </form>
      )}
    </div>
  )
}

export default QueueEstimate