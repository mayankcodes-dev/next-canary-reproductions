export default function IsrPage({ ok }: { ok: boolean }) {
  return <div>{String(ok)}</div>
}

export async function getStaticProps() {
  return { props: { ok: true }, revalidate: 60 }
}
