import { Button, Table } from '../../../ui'
import { usd } from '../../../data'
import { Group } from '../Controls'
import { downloadFile } from '../download'

export function Certificates({ state }) {
  function certificate(id, text) {
    return (
      <Button
        onClick={() =>
          downloadFile(
            id + '.txt',
            'AURGATE · Demo certificate\n' + state.profile.name + '\n' + text + '\n' + id,
            'text/plain',
          )
        }
      >
        Download
      </Button>
    )
  }
  return (
    <>
      <Group title="Funded Trader" description="Download a certificate for each challenge you’ve passed.">
        <Table
          columns={['Challenge', 'Funded on', '']}
          empty="Pass a challenge to earn your first certificate."
          rows={state.accounts
            .filter((a) => a.stage === 'Funded')
            .map((a) => ({ key: a.id, cells: [a.name, a.fundedOn || '—', certificate(a.id, a.name)] }))}
        />
      </Group>
      <Group title="Payouts" description="Download a certificate for each payout you’ve received.">
        <Table
          columns={['Processed on', 'Amount', 'Transaction', '']}
          empty="No payouts yet"
          rows={state.payouts.map((a) => ({
            key: a.id,
            cells: [a.date, usd(a.amount), a.id, certificate(a.id, usd(a.amount) + ' · ' + a.date)],
          }))}
        />
      </Group>
    </>
  )
}
