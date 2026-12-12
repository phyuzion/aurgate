import { Button, Table } from '../../../ui'
import { Group, Verify } from '../Controls'

export function Security({ state, actions }) {
  const sessions = state.preferences.otherSessions ?? ['Demo browser']
  return (
    <>
      <Group title="Password" description="Use a strong and unique password." action={<small>Soon</small>} />
      <Group
        title="Email Verification"
        description="Verify your email address to secure your account."
        action={<small>Soon</small>}
      />
      <Group
        title="KYC Verification"
        description="Complete identity verification for enhanced features."
        action={<Verify state={state} actions={actions} />}
      />
      <Group
        title="2FA Authentication"
        description="Add an extra layer of security to your account."
        action={<small>Soon</small>}
      />
      <Group
        title="Log out of all devices"
        description="End all demo sessions except the current one."
        action={
          <Button disabled={!sessions.length} onClick={() => actions.preference('otherSessions', [])}>
            Log out
          </Button>
        }
      />
      <Group title="Active sessions">
        <Table
          columns={['Device', 'Location', 'Created', '']}
          rows={[
            { key: 'current', cells: ['This browser', 'Local', 'Current session', 'Active'] },
            ...sessions.map((device) => ({
              key: device,
              cells: [
                device,
                'Local',
                'Demo session',
                <Button
                  onClick={() =>
                    actions.preference(
                      'otherSessions',
                      sessions.filter((item) => item !== device),
                    )
                  }
                >
                  Log out
                </Button>,
              ],
            })),
          ]}
        />
      </Group>
    </>
  )
}
