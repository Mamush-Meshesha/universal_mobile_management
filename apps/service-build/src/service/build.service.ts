import Docker from 'dockerode';

const docker = new Docker({ socketPath: '/var/run/docker.sock' });

export const spawnBuildContainer = async (projectId: string, repoUrl: string) => {
  console.log(`Spawning docker container for project ${projectId}...`);
  
  try {
    const container = await docker.createContainer({
      Image: 'alpine',
      Cmd: ['sh', '-c', `echo "Cloning ${repoUrl}..." && sleep 2 && echo "Build success!"`],
      Tty: false,
    });

    await container.start();
    
    const stream = await container.logs({
      follow: true,
      stdout: true,
      stderr: true,
    });

    stream.on('data', (chunk) => {
      console.log(`[Docker ${projectId}]: ${chunk.toString('utf8').trim()}`);
    });

    await container.wait();
    console.log(`Container for project ${projectId} finished successfully.`);
  } catch (error) {
    console.error(`[Docker] Failed to spawn container for ${projectId}:`, error);
  }
};
